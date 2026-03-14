// server.js — Entry Point
require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const path    = require('path');
const fs      = require('fs');

const app = express();

// ── Ensure upload directories exist ─────────────────────────────
['uploads/photos', 'uploads/resumes'].forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

// ── Middleware ───────────────────────────────────────────────────
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files (profile photos, resumes)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Serve frontend (index.html) from /public folder
app.use(express.static(path.join(__dirname, 'public')));

// ── API Routes ───────────────────────────────────────────────────
app.use('/api/auth',         require('./routes/auth'));
app.use('/api/profile',      require('./routes/profile'));
app.use('/api/skills',       require('./routes/skills'));
app.use('/api/projects',     require('./routes/projects'));
app.use('/api/contact',      require('./routes/contact'));
app.use('/api/achievements', require('./routes/achievements'));

// Education & Experience share one router
const eduRouter = require('./routes/education');
app.use('/api',              eduRouter);

// ── Health Check ─────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// ── Fallback: Serve index.html for SPA routing ───────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── Error Handler ────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ success: false, message: err.message || 'Internal server error' });
});

// ── Start Server ─────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀  Server running on http://localhost:${PORT}`);
  console.log(`📂  API docs: http://localhost:${PORT}/api/health`);
});
