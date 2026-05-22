import { Schema, Document } from 'mongoose';
import { contactsConnection } from '../config/db';

export interface IContact extends Document {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'new' | 'replied' | 'archived';
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ContactSchema = new Schema<IContact>({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true, index: true },
  phone: { type: String, required: true, trim: true },
  subject: { type: String, required: true, trim: true },
  message: { type: String, required: true, trim: true },
  status: { type: String, enum: ['new', 'replied', 'archived'], default: 'new', index: true },
  isRead: { type: Boolean, default: false, index: true }
}, {
  timestamps: true
});

export const Contact = contactsConnection.model<IContact>('Contact', ContactSchema);
