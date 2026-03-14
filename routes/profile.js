// routes/profile.js — About Me / Profile CRUD
const express  = require('express');
const router   = express.Router();
const multer   = require('multer');
const path     = require('path');
const db       = require('../config/db');
const { protect } = require('../middleware/auth');

// ── Multer setup for profile photo & resume ──────────────────────
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const folder = file.fieldname === 'resume' ? 'uploads/resumes' : 'uploads/photos';
    cb(null, folder);
  },
  filename: (req, file, cb) => {
    const unique = `${req.user.id}-${Date.now()}${path.extname(file.originalname)}`;
    cb(null, unique);
  },
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (req, file, cb) => {
    if (file.fieldname === 'resume') {
      if (file.mimetype !== 'application/pdf')
        return cb(new Error('Resume must be a PDF'));
    } else {
      if (!file.mimetype.startsWith('image/'))
        return cb(new Error('Profile photo must be an image'));
    }
    cb(null, true);
  },
});

// ─── GET /api/profile/:userId  (public — employers can view) ────
router.get('/:userId', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT u.full_name, u.email, p.*
       FROM users u LEFT JOIN profiles p ON u.id = p.user_id
       WHERE u.id = ?`,
      [req.params.userId]
    );
    if (rows.length === 0)
      return res.status(404).json({ success: false, message: 'Profile not found' });

    res.json({ success: true, data: rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ─── PUT /api/profile  (owner only) ─────────────────────────────
router.put(
  '/',
  protect,
  upload.fields([{ name: 'photo', maxCount: 1 }, { name: 'resume', maxCount: 1 }]),
  async (req, res) => {
    const { headline, bio, location, phone, linkedin_url, github_url } = req.body;
    const updateFields = { headline, bio, location, phone, linkedin_url, github_url };

    if (req.files?.photo)
      updateFields.profile_photo = req.files.photo[0].path;
    if (req.files?.resume)
      updateFields.resume_url = req.files.resume[0].path;

    // Build dynamic SET clause
    const sets   = Object.keys(updateFields).map(k => `${k} = ?`).join(', ');
    const values = [...Object.values(updateFields), req.user.id];

    try {
      await db.query(`UPDATE profiles SET ${sets} WHERE user_id = ?`, values);
      res.json({ success: true, message: 'Profile updated' });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Server error' });
    }
  }
);

module.exports = router;
