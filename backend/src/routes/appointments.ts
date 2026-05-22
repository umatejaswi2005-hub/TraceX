import { Router, Request, Response } from 'express';
import { Appointment } from '../models/Appointment';
import { protect } from '../middleware/auth';
import { dispatchNotification } from '../utils/notifications';
import logger from '../utils/logger';

const router = Router();

// POST /api/appointments - Public submission
router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, email, phone, dateTime, service, message } = req.body;

    if (!name || !email || !phone || !dateTime || !service) {
      return res.status(400).json({ error: 'Required fields missing: name, email, phone, dateTime, service' });
    }

    const appointment = new Appointment({
      name,
      email,
      phone,
      dateTime: new Date(dateTime),
      service,
      message
    });

    await appointment.save();

    // Trigger central notification pipeline (Socket.io, Email, Twilio SMS/WhatsApp)
    dispatchNotification('appointment', appointment);

    return res.status(201).json({ success: true, data: appointment });
  } catch (err) {
    logger.error('Error creating appointment:', err);
    return res.status(500).json({ error: 'Server error while scheduling appointment' });
  }
});

// GET /api/appointments - Admin only: List all
router.get('/', protect, async (_req: Request, res: Response) => {
  try {
    const appointments = await Appointment.find().sort({ dateTime: -1 });
    return res.json(appointments);
  } catch (err) {
    logger.error('Error fetching appointments:', err);
    return res.status(500).json({ error: 'Server error fetching appointments' });
  }
});

// PATCH /api/appointments/:id - Admin only: Update status or isRead state
router.patch('/:id', protect, async (req: Request, res: Response) => {
  try {
    const { status, isRead } = req.body;
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    if (status !== undefined) appointment.status = status;
    if (isRead !== undefined) appointment.isRead = isRead;

    await appointment.save();
    return res.json({ success: true, data: appointment });
  } catch (err) {
    logger.error('Error updating appointment:', err);
    return res.status(500).json({ error: 'Server error updating appointment' });
  }
});

// DELETE /api/appointments/:id - Admin only: Delete entry
router.delete('/:id', protect, async (req: Request, res: Response) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);
    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }
    return res.json({ success: true, message: 'Appointment deleted successfully' });
  } catch (err) {
    logger.error('Error deleting appointment:', err);
    return res.status(500).json({ error: 'Server error deleting appointment' });
  }
});

export default router;
