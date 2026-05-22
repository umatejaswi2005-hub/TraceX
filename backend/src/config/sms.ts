import twilio from 'twilio';
import dotenv from 'dotenv';
import logger from '../utils/logger';

dotenv.config();

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;

const client = accountSid && authToken ? twilio(accountSid, authToken) : null;

export const sendSMS = async (body: string) => {
  if (!client || !process.env.TWILIO_PHONE_NUMBER || !process.env.ADMIN_NOTIFY_PHONE) {
    logger.warn('Twilio SMS credentials or numbers not configured. Skipping SMS dispatch.');
    return;
  }

  try {
    const message = await client.messages.create({
      body,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: process.env.ADMIN_NOTIFY_PHONE
    });
    logger.info(`Twilio SMS dispatched successfully: ${message.sid}`);
  } catch (err) {
    logger.error('Twilio SMS dispatch failed:', err);
  }
};

export const sendWhatsApp = async (body: string) => {
  if (!client || !process.env.TWILIO_WHATSAPP_NUMBER || !process.env.ADMIN_NOTIFY_PHONE) {
    logger.warn('Twilio WhatsApp credentials or numbers not configured. Skipping WhatsApp dispatch.');
    return;
  }

  try {
    const message = await client.messages.create({
      body,
      from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER}`,
      to: `whatsapp:${process.env.ADMIN_NOTIFY_PHONE}`
    });
    logger.info(`Twilio WhatsApp dispatched successfully: ${message.sid}`);
  } catch (err) {
    logger.error('Twilio WhatsApp dispatch failed:', err);
  }
};
