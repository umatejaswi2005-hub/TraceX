import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import logger from '../utils/logger';

dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: process.env.EMAIL_SECURE === 'true', // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

export const sendNotificationEmail = async (subject: string, htmlContent: string) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    logger.warn('SMTP Email credentials not configured. Skipping email dispatch.');
    return;
  }

  const mailOptions = {
    from: `"TraceX Admin Alerts" <${process.env.EMAIL_USER}>`,
    to: process.env.ADMIN_NOTIFY_EMAIL || process.env.EMAIL_USER,
    subject: `[TraceX Alert] ${subject}`,
    html: htmlContent
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    logger.info(`Email dispatched successfully: ${info.messageId}`);
  } catch (err) {
    logger.error('SMTP Email dispatch failed:', err);
  }
};
