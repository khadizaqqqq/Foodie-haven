
// sendConfirmationEmail
import { Request, Response } from 'express';
import { sendEmail } from '../../utils/emailService';
import catchAsync from '../../utils/catchAsync';

export const sendConfirmationEmail = catchAsync(async (req: Request, res: Response) => {
  const { email, name, address, phone, message } = req.body;

  if (!email || !name || !address || !phone || !message) {
    return res.status(400).json({ success: false, message: 'All fields are required!' });
  }

  const emailContent = `
    Order Confirmation

    Dear ${name},
    Thank you for your order!
    
    Address: ${address}
    Phone: ${phone}
    Message: ${message}

    We will process your order shortly and keep you updated on its status.
    If you have any questions, feel free to contact us.
    Best regards,
  `;

  await sendEmail(email, 'Payment Acknowledgement', emailContent);

  res.status(200).json({ success: true, message: 'Confirmation email sent successfully!' });
});