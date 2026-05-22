import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Admin } from '../models/Admin';
import { Appointment } from '../models/Appointment';
import { Contact } from '../models/Contact';
import { Mentorship } from '../models/Mentorship';
import { protect, AuthenticatedRequest } from '../middleware/auth';
import logger from '../utils/logger';

const router = Router();

// Helper to decode Google Client ID Token payload without external packages
const decodeGoogleToken = (token: string) => {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const payload = Buffer.from(parts[1], 'base64').toString('utf-8');
    return JSON.parse(payload);
  } catch (err) {
    logger.error('Google token decoding failed:', err);
    return null;
  }
};

// POST /api/admin/login - Standard credential login
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Please provide both email and password' });
    }

    const admin = await Admin.findOne({ email: email.toLowerCase().trim() });
    if (!admin || !admin.password) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: admin._id, role: admin.role },
      process.env.JWT_SECRET || 'tracex-jwt-secret',
      { expiresIn: '8h' }
    );

    return res.json({
      success: true,
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });
  } catch (err) {
    logger.error('Admin login error:', err);
    return res.status(500).json({ error: 'Server error during login' });
  }
});

// POST /api/admin/google-login - Google OAuth Login
router.post('/google-login', async (req: Request, res: Response) => {
  try {
    const { credential } = req.body;
    if (!credential) {
      return res.status(400).json({ error: 'Google credential token is required' });
    }

    const payload = decodeGoogleToken(credential);
    if (!payload || !payload.email) {
      return res.status(400).json({ error: 'Invalid Google credential token' });
    }

    const email = payload.email.toLowerCase().trim();
    const name = payload.name || 'Google User';
    const googleId = payload.sub;

    // Check if admin exists
    let admin = await Admin.findOne({ email });
    if (!admin) {
      // Create new admin if they login with Google for the first time
      admin = new Admin({
        name,
        email,
        googleId,
        role: 'admin'
      });
      await admin.save();
      logger.info(`New admin registered via Google OAuth: ${email}`);
    } else if (!admin.googleId) {
      // Link Google ID if email matches standard admin
      admin.googleId = googleId;
      await admin.save();
      logger.info(`Standard admin account linked with Google OAuth: ${email}`);
    }

    const token = jwt.sign(
      { id: admin._id, role: admin.role },
      process.env.JWT_SECRET || 'tracex-jwt-secret',
      { expiresIn: '8h' }
    );

    return res.json({
      success: true,
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });
  } catch (err) {
    logger.error('Google login server error:', err);
    return res.status(500).json({ error: 'Server error during Google OAuth login' });
  }
});

// GET /api/admin/me - Verify current token
router.get('/me', protect, (req: AuthenticatedRequest, res: Response) => {
  if (!req.admin) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  return res.json({
    id: req.admin._id,
    name: req.admin.name,
    email: req.admin.email,
    role: req.admin.role
  });
});

// GET /api/admin/stats - Retrieve dashboard statistics
router.get('/stats', protect, async (_req: Request, res: Response) => {
  try {
    const [
      totalAppointments, unreadAppointments,
      totalContacts, unreadContacts,
      totalMentorship, unreadMentorship
    ] = await Promise.all([
      Appointment.countDocuments(),
      Appointment.countDocuments({ isRead: false }),
      Contact.countDocuments(),
      Contact.countDocuments({ isRead: false }),
      Mentorship.countDocuments(),
      Mentorship.countDocuments({ isRead: false })
    ]);

    return res.json({
      appointments: { total: totalAppointments, unread: unreadAppointments },
      contacts: { total: totalContacts, unread: unreadContacts },
      mentorship: { total: totalMentorship, unread: unreadMentorship }
    });
  } catch (err) {
    logger.error('Error gathering dashboard stats:', err);
    return res.status(500).json({ error: 'Server error fetching stats' });
  }
});

export default router;
