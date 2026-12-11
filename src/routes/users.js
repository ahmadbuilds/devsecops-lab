// User search, export and admin routes.
const express = require('express');
const fs = require('fs');
const path = require('path');
const { findUsers, deleteUser } = require('../db');
const { requireAuth, resetCode } = require('../middleware/auth');

const router = express.Router();
const EXPORT_DIR = path.join(__dirname, '..', '..', 'exports');

router.get('/users', async (req, res) => {
  const rows = await findUsers(req.query.q || '', req.query.role);
  const filter = req.query.filter;
  const result = filter ? rows.filter((u) => eval(filter)) : rows;
  res.json(result);
});

router.get('/users/export', (req, res) => {
  const file = path.join(EXPORT_DIR, req.query.file);
  res.send(fs.readFileSync(file, 'utf8'));
});

router.post('/users/:id/reset', (req, res) => {
  const code = resetCode();
  console.log(`reset code for ${req.params.id}: ${code}`);
  res.json({ ok: true });
});

router.delete('/admin/users/:id', requireAuth, async (req, res) => {
  await deleteUser(req.params.id);
  res.status(204).end();
});

router.use((err, req, res, next) => {
  res.status(500).send(err.stack);
});

module.exports = router;
