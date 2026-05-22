import mongoose, { Connection } from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017';

// Dynamically construct database-specific URIs from the base connection string
const getDbUri = (dbName: string): string => {
  if (MONGO_URI.includes('?')) {
    const [base, query] = MONGO_URI.split('?');
    const lastSlash = base.lastIndexOf('/');
    const protocolIndex = base.indexOf('://');
    if (lastSlash > protocolIndex + 2) {
      const newBase = base.substring(0, lastSlash + 1) + dbName;
      return `${newBase}?${query}`;
    } else {
      return `${base}/${dbName}?${query}`;
    }
  } else {
    if (MONGO_URI.endsWith('/')) {
      return `${MONGO_URI}${dbName}`;
    } else {
      const lastSlash = MONGO_URI.lastIndexOf('/');
      const protocolIndex = MONGO_URI.indexOf('://');
      if (lastSlash > protocolIndex + 2) {
        return MONGO_URI.substring(0, lastSlash + 1) + dbName;
      }
      return `${MONGO_URI}/${dbName}`;
    }
  }
};

export const appointmentsConnection: Connection = mongoose.createConnection(getDbUri('appointments_db'));
export const contactsConnection: Connection = mongoose.createConnection(getDbUri('contacts_db'));
export const mentorshipConnection: Connection = mongoose.createConnection(getDbUri('mentorship_db'));
export const adminConnection: Connection = mongoose.createConnection(getDbUri('admin_db'));

appointmentsConnection.on('connected', () => console.log('Mongoose: Connected to appointments_db'));
contactsConnection.on('connected', () => console.log('Mongoose: Connected to contacts_db'));
mentorshipConnection.on('connected', () => console.log('Mongoose: Connected to mentorship_db'));
adminConnection.on('connected', () => console.log('Mongoose: Connected to admin_db'));

appointmentsConnection.on('error', (err) => console.error('Mongoose: appointments_db error:', err));
contactsConnection.on('error', (err) => console.error('Mongoose: contacts_db error:', err));
mentorshipConnection.on('error', (err) => console.error('Mongoose: mentorship_db error:', err));
adminConnection.on('error', (err) => console.error('Mongoose: admin_db error:', err));
