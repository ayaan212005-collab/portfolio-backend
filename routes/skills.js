// routes/skills.js — Skills CRUD
const express = require('express');
const router  = express.Router();
const db      = require('../config/db');
const { protect } = require('../middleware/auth');

// GET /api/skills/:userId  — public
router.get('/:userId', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM skills WHERE user_id = ? ORDER BY category, level DESC',
      [req.params.userId]
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// POST /api/skills  — owner adds skill
router.post('/', protect, async (req, res) => {
  const { name, category, level } = req.body;
  if (!name) return res.status(400).json({ success: false, message: 'Skill name required' });

  try {
    const [result] = await db.query(
      'INSERT INTO skills (user_id, name, category, level) VALUES (?, ?, ?, ?)',
      [req.user.id, name, category || null, level || null]
    );
    res.status(201).json({ success: true, id: result.insertId, message: 'Skill added' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// PUT /api/skills/:id  — owner updates skill
router.put('/:id', protect, async (req, res) => {
  const { name, category, level } = req.body;
  try {
    await db.query(
      'UPDATE skills SET name = ?, category = ?, level = ? WHERE id = ? AND user_id = ?',
      [name, category, level, req.params.id, req.user.id]
    );
    res.json({ success: true, message: 'Skill updated' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// DELETE /api/skills/:id  — owner deletes skill
router.delete('/:id', protect, async (req, res) => {
  try {
    await db.query('DELETE FROM skills WHERE id = ? AND user_id = ?', [req.params.id, req.user.id]);
    res.json({ success: true, message: 'Skill deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
