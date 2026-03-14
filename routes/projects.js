// routes/projects.js — Projects CRUD
const express = require('express');
const router  = express.Router();
const db      = require('../config/db');
const { protect } = require('../middleware/auth');

// GET /api/projects/:userId  — public (employers can browse)
router.get('/:userId', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM projects WHERE user_id = ? ORDER BY created_at DESC',
      [req.params.userId]
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// POST /api/projects  — owner adds project
router.post('/', protect, async (req, res) => {
  const { title, description, tech_stack, role, github_url, live_url } = req.body;
  if (!title) return res.status(400).json({ success: false, message: 'Title required' });

  try {
    const [result] = await db.query(
      `INSERT INTO projects (user_id, title, description, tech_stack, role, github_url, live_url)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [req.user.id, title, description, tech_stack, role, github_url, live_url]
    );
    res.status(201).json({ success: true, id: result.insertId, message: 'Project added' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// PUT /api/projects/:id  — owner updates project
router.put('/:id', protect, async (req, res) => {
  const { title, description, tech_stack, role, github_url, live_url } = req.body;
  try {
    await db.query(
      `UPDATE projects SET title=?, description=?, tech_stack=?, role=?, github_url=?, live_url=?
       WHERE id=? AND user_id=?`,
      [title, description, tech_stack, role, github_url, live_url, req.params.id, req.user.id]
    );
    res.json({ success: true, message: 'Project updated' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// DELETE /api/projects/:id  — owner deletes project
router.delete('/:id', protect, async (req, res) => {
  try {
    await db.query('DELETE FROM projects WHERE id=? AND user_id=?', [req.params.id, req.user.id]);
    res.json({ success: true, message: 'Project deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
