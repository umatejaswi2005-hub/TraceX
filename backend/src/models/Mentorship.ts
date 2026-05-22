import { Schema, Document } from 'mongoose';
import { mentorshipConnection } from '../config/db';

export interface IMentorship extends Document {
  name: string;
  email: string;
  phone: string;
  examInterest: string;
  educationLevel: string;
  courseInterest: string;
  questions?: string;
  status: 'pending' | 'interviewed' | 'accepted' | 'rejected';
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const MentorshipSchema = new Schema<IMentorship>({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true, index: true },
  phone: { type: String, required: true, trim: true },
  examInterest: { type: String, required: true, trim: true },
  educationLevel: { type: String, required: true, trim: true },
  courseInterest: { type: String, required: true, trim: true },
  questions: { type: String, trim: true },
  status: { type: String, enum: ['pending', 'interviewed', 'accepted', 'rejected'], default: 'pending', index: true },
  isRead: { type: Boolean, default: false, index: true }
}, {
  timestamps: true
});

export const Mentorship = mentorshipConnection.model<IMentorship>('Mentorship', MentorshipSchema);
