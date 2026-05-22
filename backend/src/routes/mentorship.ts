import { Router, Request, Response } from 'express';
import { Mentorship } from '../models/Mentorship';
import { protect } from '../middleware/auth';
import { dispatchNotification } from '../utils/notifications';
import logger from '../utils/logger';

const router = Router();

// POST /api/mentorship - Public submission
router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, email, phone, examInterest, educationLevel, courseInterest, questions } = req.body;

    if (!name || !email || !phone || !examInterest || !educationLevel || !courseInterest) {
      return res.status(400).json({ error: 'Required fields missing: name, email, phone, examInterest, educationLevel, courseInterest' });
    }

    const mentorship = new Mentorship({
      name,
      email,
      phone,
      examInterest,
      educationLevel,
      courseInterest,
      questions
    });

    await mentorship.save();

    // Trigger central notification pipeline
    dispatchNotification('mentorship', mentorship);

    return res.status(201).json({ success: true, data: mentorship });
  } catch (err) {
    logger.error('Error creating mentorship application:', err);
    return res.status(500).json({ error: 'Server error while submitting mentorship application' });
  }
});

// GET /api/mentorship - Admin only: List all
router.get('/', protect, async (_req: Request, res: Response) => {
  try {
    const applications = await Mentorship.find().sort({ createdAt: -1 });
    return res.json(applications);
  } catch (err) {
    logger.error('Error fetching mentorship applications:', err);
    return res.status(500).json({ error: 'Server error fetching applications' });
  }
});

// PATCH /api/mentorship/:id - Admin only: Update status or isRead state
router.patch('/:id', protect, async (req: Request, res: Response) => {
  try {
    const { status, isRead } = req.body;
    const mentorship = await Mentorship.findById(req.params.id);

    if (!mentorship) {
      return res.status(404).json({ error: 'Mentorship application not found' });
    }

    if (status !== undefined) mentorship.status = status;
    if (isRead !== undefined) mentorship.isRead = isRead;

    await mentorship.save();
    return res.json({ success: true, data: mentorship });
  } catch (err) {
    logger.error('Error updating mentorship application:', err);
    return res.status(500).json({ error: 'Server error updating application' });
  }
});

// DELETE /api/mentorship/:id - Admin only: Delete entry
router.delete('/:id', protect, async (req: Request, res: Response) => {
  try {
    const mentorship = await Mentorship.findByIdAndDelete(req.params.id);
    if (!mentorship) {
      return res.status(404).json({ error: 'Mentorship application not found' });
    }
    return res.json({ success: true, message: 'Mentorship application deleted successfully' });
  } catch (err) {
    logger.error('Error deleting mentorship application:', err);
    return res.status(500).json({ error: 'Server error deleting application' });
  }
});

export default router;
