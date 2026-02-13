import nodemailer from 'nodemailer';


const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'your-email@gmail.com',
    pass: 'your-email-password',
  },
});


export const sendEmail = async (to, subject, text) => {
  try {
    const info = await transporter.sendMail({
      from: '"Your Name" <your-email@gmail.com>',
      to,
      subject,
      text,
    });

    console.log('Email yuborildi: %s', info.messageId);
    return info;
  } catch (error) {
    console.error('Email yuborishda xatolik yuz berdi:', error);
    throw error;
  }
};