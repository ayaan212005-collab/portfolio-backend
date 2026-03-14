// routes/education.js — Education & Experience CRUD
const express = require('express');
const router  = express.Router();
const db      = require('../config/db');
const { protect } = require('../middleware/auth');

// ── EDUCATION ────────────────────────────────────────────────────

// GET /api/education/:userId
router.get('/education/:userId', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM education WHERE user_id = ? ORDER BY end_year DESC',
      [req.params.userId]
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// POST /api/education
router.post('/education', protect, async (req, res) => {
  const { institution, degree, field, cgpa, start_year, end_year } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO education (user_id, institution, degree, field, cgpa, start_year, end_year) VALUES (?,?,?,?,?,?,?)',
      [req.user.id, institution, degree, field, cgpa, start_year, end_year]
    );
    res.status(201).json({ success: true, id: result.insertId });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// PUT /api/education/:id
router.put('/education/:id', protect, async (req, res) => {
  const { institution, degree, field, cgpa, start_year, end_year } = req.body;
  try {
    await db.query(
      'UPDATE education SET institution=?,degree=?,field=?,cgpa=?,start_year=?,end_year=? WHERE id=? AND user_id=?',
      [institution, degree, field, cgpa, start_year, end_year, req.params.id, req.user.id]
    );
    res.json({ success: true, message: 'Updated' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// DELETE /api/education/:id
router.delete('/education/:id', protect, async (req, res) => {
  try {
    await db.query('DELETE FROM education WHERE id=? AND user_id=?', [req.params.id, req.user.id]);
    res.json({ success: true, message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ── EXPERIENCE ───────────────────────────────────────────────────

// GET /api/experience/:userId
router.get('/experience/:userId', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM experience WHERE user_id = ? ORDER BY start_date DESC',
      [req.params.userId]
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// POST /api/experience
router.post('/experience', protect, async (req, res) => {
  const { company, role, description, start_date, end_date } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO experience (user_id, company, role, description, start_date, end_date) VALUES (?,?,?,?,?,?)',
      [req.user.id, company, role, description, start_date, end_date || null]
    );
    res.status(201).json({ success: true, id: result.insertId });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// DELETE /api/experience/:id
router.delete('/experience/:id', protect, async (req, res) => {
  try {
    await db.query('DELETE FROM experience WHERE id=? AND user_id=?', [req.params.id, req.user.id]);
    res.json({ success: true, message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
