import { Schema, Document } from 'mongoose';
import { appointmentsConnection } from '../config/db';

export interface IAppointment extends Document {
  name: string;
  email: string;
  phone: string;
  dateTime: Date;
  service: string;
  message?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const AppointmentSchema = new Schema<IAppointment>({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true, index: true },
  phone: { type: String, required: true, trim: true },
  dateTime: { type: Date, required: true, index: true },
  service: { type: String, required: true, trim: true },
  message: { type: String, trim: true },
  status: { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'pending', index: true },
  isRead: { type: Boolean, default: false, index: true }
}, {
  timestamps: true
});

export const Appointment = appointmentsConnection.model<IAppointment>('Appointment', AppointmentSchema);
