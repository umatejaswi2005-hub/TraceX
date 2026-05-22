import { Schema, Document } from 'mongoose';
import { adminConnection } from '../config/db';

export interface IAdmin extends Document {
  name: string;
  email: string;
  password?: string;
  googleId?: string;
  role: 'admin' | 'superadmin';
  createdAt: Date;
  updatedAt: Date;
}

const AdminSchema = new Schema<IAdmin>({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true, unique: true, index: true },
  password: { type: String },
  googleId: { type: String, index: true },
  role: { type: String, enum: ['admin', 'superadmin'], default: 'admin' }
}, {
  timestamps: true
});

export const Admin = adminConnection.model<IAdmin>('Admin', AdminSchema);
