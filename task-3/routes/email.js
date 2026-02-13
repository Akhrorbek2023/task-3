import express from 'express';
import { sendEmail } from '../middleware/mailer.js';

const emailRouter = express.Router();

router.post('/send-email', async (req, res) => {
  const { to, subject, text } = req.body;

  try {
    const info = await sendEmail(to, subject, text);
    res.status(200).json({ message: 'Email muvaffaqiyatli yuborildi!', info });
  } catch (error) {
    res.status(500).json({ message: 'Email yuborishda xatolik yuz berdi.', error: error.message });
  }
});

export default emailRouter;