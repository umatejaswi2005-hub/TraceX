import { sendNotificationEmail } from '../config/email';
import { sendSMS, sendWhatsApp } from '../config/sms';
import logger from './logger';
import { Server } from 'socket.io';

let ioInstance: Server | null = null;

export const setIoInstance = (io: Server) => {
  ioInstance = io;
};

export const dispatchNotification = async (type: 'appointment' | 'contact' | 'mentorship', data: any) => {
  const title = `New ${type.charAt(0).toUpperCase() + type.slice(1)} Submission`;
  const message = `You received a new ${type} from ${data.name || 'User'} (${data.email || 'no email'})`;

  // 1. Real-time Socket.io Notification
  if (ioInstance) {
    ioInstance.to('admin_room').emit('new_submission', {
      type,
      title,
      message,
      data: {
        id: data._id || data.id,
        name: data.name,
        email: data.email,
        phone: data.phone,
        createdAt: data.createdAt || new Date()
      },
      timestamp: new Date()
    });
    logger.info(`Socket notification emitted to admin_room for new ${type}`);
  } else {
    logger.warn('Socket.io instance not configured in notification manager.');
  }

  // 2. Email HTML Template Layout
  const emailHtml = `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 20px auto; padding: 30px; border: 1px solid #e5e7eb; border-radius: 12px; background-color: #ffffff; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
      <div style="text-align: center; margin-bottom: 20px; border-bottom: 2px solid #f3f4f6; padding-bottom: 15px;">
        <h2 style="color: #4f46e5; margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -0.025em;">TraceX Notification Gateway</h2>
        <span style="font-size: 12px; color: #6b7280; font-weight: 500;">Real-time System Alert</span>
      </div>
      <div style="margin-bottom: 25px;">
        <p style="font-size: 16px; color: #374151; margin-bottom: 8px;"><strong>Submission Type:</strong> <span style="background-color: #e0e7ff; color: #4338ca; padding: 2px 8px; border-radius: 4px; font-size: 14px; font-weight: 600; text-transform: uppercase;">${type}</span></p>
        <p style="font-size: 15px; color: #4b5563; margin-top: 15px;">A new form has been submitted with the following details:</p>
      </div>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <tr style="border-bottom: 1px solid #f3f4f6;">
          <td style="padding: 10px 0; font-weight: 600; color: #374151; width: 35%;">Name</td>
          <td style="padding: 10px 0; color: #4b5563;">${data.name || 'N/A'}</td>
        </tr>
        <tr style="border-bottom: 1px solid #f3f4f6;">
          <td style="padding: 10px 0; font-weight: 600; color: #374151;">Email</td>
          <td style="padding: 10px 0; color: #4b5563;"><a href="mailto:${data.email}" style="color: #4f46e5; text-decoration: none;">${data.email || 'N/A'}</a></td>
        </tr>
        <tr style="border-bottom: 1px solid #f3f4f6;">
          <td style="padding: 10px 0; font-weight: 600; color: #374151;">Phone</td>
          <td style="padding: 10px 0; color: #4b5563;"><a href="tel:${data.phone}" style="color: #4f46e5; text-decoration: none;">${data.phone || 'N/A'}</a></td>
        </tr>
        ${data.service ? `
        <tr style="border-bottom: 1px solid #f3f4f6;">
          <td style="padding: 10px 0; font-weight: 600; color: #374151;">Service</td>
          <td style="padding: 10px 0; color: #4b5563;">${data.service}</td>
        </tr>` : ''}
        ${data.dateTime ? `
        <tr style="border-bottom: 1px solid #f3f4f6;">
          <td style="padding: 10px 0; font-weight: 600; color: #374151;">Appointment Date</td>
          <td style="padding: 10px 0; color: #4b5563;">${new Date(data.dateTime).toLocaleString()}</td>
        </tr>` : ''}
        ${data.subject ? `
        <tr style="border-bottom: 1px solid #f3f4f6;">
          <td style="padding: 10px 0; font-weight: 600; color: #374151;">Subject</td>
          <td style="padding: 10px 0; color: #4b5563;">${data.subject}</td>
        </tr>` : ''}
        ${data.examInterest ? `
        <tr style="border-bottom: 1px solid #f3f4f6;">
          <td style="padding: 10px 0; font-weight: 600; color: #374151;">Exam</td>
          <td style="padding: 10px 0; color: #4b5563;">${data.examInterest}</td>
        </tr>` : ''}
        ${data.educationLevel ? `
        <tr style="border-bottom: 1px solid #f3f4f6;">
          <td style="padding: 10px 0; font-weight: 600; color: #374151;">Education Level</td>
          <td style="padding: 10px 0; color: #4b5563;">${data.educationLevel}</td>
        </tr>` : ''}
        ${data.courseInterest ? `
        <tr style="border-bottom: 1px solid #f3f4f6;">
          <td style="padding: 10px 0; font-weight: 600; color: #374151;">Target Course</td>
          <td style="padding: 10px 0; color: #4b5563;">${data.courseInterest}</td>
        </tr>` : ''}
      </table>
      ${data.message || data.questions ? `
      <div style="background-color: #f9fafb; padding: 15px; border-radius: 8px; border: 1px solid #f3f4f6; margin-top: 15px;">
        <h4 style="margin: 0 0 8px 0; color: #374151; font-size: 14px; font-weight: 600;">Message/Questions</h4>
        <p style="margin: 0; color: #4b5563; font-size: 14px; line-height: 1.5; white-space: pre-wrap;">${data.message || data.questions}</p>
      </div>` : ''}
      <div style="margin-top: 30px; text-align: center; font-size: 12px; color: #9ca3af; border-top: 1px solid #f3f4f6; padding-top: 15px;">
        This is an automated notification from the TraceX Admin alert pipeline.
      </div>
    </div>
  `;

  // 3. Fire Email, SMS, and WhatsApp alerts in parallel
  Promise.allSettled([
    sendNotificationEmail(title, emailHtml),
    sendSMS(`[TraceX Alert] ${message}`),
    sendWhatsApp(`*TraceX Alert*\n\n${message}`)
  ]).then((results) => {
    logger.info(`Parallel alert dispatches completed: ${JSON.stringify(results.map(r => r.status))}`);
  });
};
export { ioInstance };
