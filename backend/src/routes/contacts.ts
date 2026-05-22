import { Router, Request, Response } from 'express';
import { Contact } from '../models/Contact';
import { protect } from '../middleware/auth';
import { dispatchNotification } from '../utils/notifications';
import logger from '../utils/logger';

const router = Router();

// POST /api/contacts - Public submission
router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !phone || !subject || !message) {
      return res.status(400).json({ error: 'Required fields missing: name, email, phone, subject, message' });
    }

    const contact = new Contact({
      name,
      email,
      phone,
      subject,
      message
    });

    await contact.save();

    // Trigger central notification pipeline
    dispatchNotification('contact', contact);

    return res.status(201).json({ success: true, data: contact });
  } catch (err) {
    logger.error('Error creating contact:', err);
    return res.status(500).json({ error: 'Server error while sending contact message' });
  }
});

// GET /api/contacts - Admin only: List all
router.get('/', protect, async (_req: Request, res: Response) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    return res.json(contacts);
  } catch (err) {
    logger.error('Error fetching contacts:', err);
    return res.status(500).json({ error: 'Server error fetching contacts' });
  }
});

// PATCH /api/contacts/:id - Admin only: Update status or isRead state
router.patch('/:id', protect, async (req: Request, res: Response) => {
  try {
    const { status, isRead } = req.body;
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({ error: 'Contact entry not found' });
    }

    if (status !== undefined) contact.status = status;
    if (isRead !== undefined) contact.isRead = isRead;

    await contact.save();
    return res.json({ success: true, data: contact });
  } catch (err) {
    logger.error('Error updating contact:', err);
    return res.status(500).json({ error: 'Server error updating contact' });
  }
});

// DELETE /api/contacts/:id - Admin only: Delete entry
router.delete('/:id', protect, async (req: Request, res: Response) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) {
      return res.status(404).json({ error: 'Contact entry not found' });
    }
    return res.json({ success: true, message: 'Contact entry deleted successfully' });
  } catch (err) {
    logger.error('Error deleting contact:', err);
    return res.status(500).json({ error: 'Server error deleting contact' });
  }
});

export default router;
