// routes/achievements.js — Achievements & Certifications
const express = require('express');
const router  = express.Router();
const db      = require('../config/db');
const { protect } = require('../middleware/auth');

// GET /api/achievements/:userId  — public
router.get('/:userId', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM achievements WHERE user_id = ? ORDER BY issued_date DESC',
      [req.params.userId]
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// POST /api/achievements  — owner adds
router.post('/', protect, async (req, res) => {
  const { title, issuer, type, issued_date, cert_url } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO achievements (user_id, title, issuer, type, issued_date, cert_url) VALUES (?,?,?,?,?,?)',
      [req.user.id, title, issuer, type || 'achievement', issued_date, cert_url]
    );
    res.status(201).json({ success: true, id: result.insertId });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// DELETE /api/achievements/:id  — owner deletes
router.delete('/:id', protect, async (req, res) => {
  try {
    await db.query('DELETE FROM achievements WHERE id=? AND user_id=?', [req.params.id, req.user.id]);
    res.json({ success: true, message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
