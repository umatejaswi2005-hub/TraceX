import dotenv from 'dotenv';
import path from 'path';
import { existsSync } from 'fs';

// Load environment variables from .env (in project root)
const envPath = path.resolve(__dirname, '../../../.env');

if (existsSync(envPath)) {
  dotenv.config({ path: envPath });
} else {
  dotenv.config(); // Try current directory
}

import bcrypt from 'bcryptjs';
import { Admin } from '../models/Admin';
import { Appointment } from '../models/Appointment';
import { Contact } from '../models/Contact';
import { Mentorship } from '../models/Mentorship';
import {
  appointmentsConnection,
  contactsConnection,
  mentorshipConnection,
  adminConnection
} from '../config/db';

const waitConnections = async () => {
  const check = (conn: any) => {
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error(`Connection timeout for ${conn.name || 'unknown'}`));
      }, 10000); // 10 second timeout per connection

      if (conn.readyState === 1) {
        clearTimeout(timeout);
        resolve(true);
      } else {
        conn.once('connected', () => {
          clearTimeout(timeout);
          resolve(true);
        });
        conn.once('error', (err: any) => {
          clearTimeout(timeout);
          reject(err);
        });
      }
    });
  };
  await Promise.all([
    check(appointmentsConnection),
    check(contactsConnection),
    check(mentorshipConnection),
    check(adminConnection)
  ]).catch(err => {
    throw new Error(`Failed to connect to MongoDB. Check your MONGO_URI in .env file.\nError: ${err.message}`);
  });
};

const seed = async () => {
  try {
    console.log('Mongoose: Waiting for all connections to establish...');
    await waitConnections();
    console.log('Mongoose: Connections established. Seeding collections...');

    // 1. Seed Admin
    const adminExists = await Admin.findOne({ email: 'admin@tracex.com' });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('adminpass', 10);
      await Admin.create({
        name: 'System Admin',
        email: 'admin@tracex.com',
        password: hashedPassword,
        role: 'superadmin'
      });
      console.log('Seeded superadmin: admin@tracex.com / adminpass');
    } else {
      console.log('Superadmin user already exists.');
    }

    // 2. Seed Appointments
    await Appointment.deleteMany({});
    await Appointment.create([
      {
        name: 'Aarav Mehta',
        email: 'aarav.mehta@example.com',
        phone: '+919876543210',
        dateTime: new Date(Date.now() + 24 * 60 * 60 * 1000),
        service: 'Career Counseling',
        message: 'Need help choosing between Computer Science and Mechanical Engineering.',
        status: 'pending',
        isRead: false
      },
      {
        name: 'Diya Sharma',
        email: 'diya.s@example.com',
        phone: '+918765432109',
        dateTime: new Date(Date.now() + 48 * 60 * 60 * 1000),
        service: 'Exam Preparation',
        message: 'Looking for a structured roadmap to prepare for IAT 2026.',
        status: 'confirmed',
        isRead: true
      }
    ]);
    console.log('Seeded sample appointments.');

    // 3. Seed Contacts
    await Contact.deleteMany({});
    await Contact.create([
      {
        name: 'Rohan Deshmukh',
        email: 'rohan.d@example.com',
        phone: '+917654321098',
        subject: 'Partnership Inquiry',
        message: 'Do you collaborate with schools in Pune for online mentorship programs?',
        status: 'new',
        isRead: false
      },
      {
        name: 'Anjali Nair',
        email: 'anjali@example.com',
        phone: '+916543210987',
        subject: 'Mentorship Slots',
        message: 'Are there any slots available for one-on-one sessions this week?',
        status: 'replied',
        isRead: true
      }
    ]);
    console.log('Seeded sample contacts.');

    // 4. Seed Mentorships
    await Mentorship.deleteMany({});
    await Mentorship.create([
      {
        name: 'Kabir Kapoor',
        email: 'kabir.k@example.com',
        phone: '+919998887776',
        examInterest: 'JEE Advanced',
        educationLevel: '12th Pass',
        courseInterest: 'B.Tech CSE',
        questions: 'What rank is generally needed in JEE Advanced to get IIT Madras CSE?',
        status: 'pending',
        isRead: false
      },
      {
        name: 'Isha Patel',
        email: 'isha.patel@example.com',
        phone: '+918887776665',
        examInterest: 'NEET UG',
        educationLevel: '12th Class',
        courseInterest: 'MBBS',
        questions: 'How to manage board exam prep along with NEET UG mocks?',
        status: 'interviewed',
        isRead: true
      }
    ]);
    console.log('Seeded sample mentorship applications.');

    console.log('Database seeding successfully finished!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding process failed:', err);
    process.exit(1);
  }
};

seed();
