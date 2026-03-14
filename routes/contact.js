// routes/contact.js — Contact form & message inbox
const express    = require('express');
const router     = express.Router();
const nodemailer = require('nodemailer');
const { body, validationResult } = require('express-validator');
const db         = require('../config/db');
const { protect } = require('../middleware/auth');

// Nodemailer transporter (Gmail)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,   // Gmail App Password
  },
});

// ─── POST /api/contact  — visitor sends message ─────────────────
router.post(
  '/',
  [
    body('sender_name').trim().notEmpty().withMessage('Name is required'),
    body('sender_email').isEmail().withMessage('Valid email is required'),
    body('message').trim().notEmpty().withMessage('Message is required'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ success: false, errors: errors.array() });

    const { sender_name, sender_email, subject, message } = req.body;

    try {
      // 1. Save to DB
      await db.query(
        'INSERT INTO contact_messages (sender_name, sender_email, subject, message) VALUES (?, ?, ?, ?)',
        [sender_name, sender_email, subject || '(No subject)', message]
      );

      // 2. Send email notification to portfolio owner
      await transporter.sendMail({
        from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
        to:   process.env.OWNER_EMAIL,
        subject: `📬 New Message: ${subject || '(No subject)'}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>From:</strong> ${sender_name} &lt;${sender_email}&gt;</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <hr/>
          <p>${message.replace(/\n/g, '<br>')}</p>
        `,
      });

      // 3. Send auto-reply to visitor
      await transporter.sendMail({
        from:    `"Harish Puli" <${process.env.EMAIL_USER}>`,
        to:      sender_email,
        subject: 'Thanks for reaching out! ✉️',
        html: `
          <p>Hi ${sender_name},</p>
          <p>Thank you for your message. I have received it and will get back to you soon!</p>
          <br/>
          <p>Best regards,<br/>Harish Puli</p>
        `,
      });

      res.json({ success: true, message: 'Message sent successfully!' });
    } catch (err) {
      console.error('Contact error:', err);
      res.status(500).json({ success: false, message: 'Failed to send message' });
    }
  }
);

// ─── GET /api/contact/messages  — owner views inbox ─────────────
router.get('/messages', protect, async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM contact_messages ORDER BY created_at DESC'
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ─── PATCH /api/contact/messages/:id/read  — mark as read ───────
router.patch('/messages/:id/read', protect, async (req, res) => {
  try {
    await db.query('UPDATE contact_messages SET is_read = TRUE WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Marked as read' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
