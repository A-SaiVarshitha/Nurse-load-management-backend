const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', async (req, res) => {
  try {
    const [nurses] = await db.query('SELECT * FROM nurses');
    res.json(nurses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, email, specialization, max_hours_per_week } = req.body;
    const [result] = await db.query(
      'INSERT INTO nurses (name, email, specialization, max_hours_per_week) VALUES (?, ?, ?, ?)',
      [name, email, specialization, max_hours_per_week]
    );
    res.json({ id: result.insertId, message: 'Nurse added successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    await db.query('UPDATE nurses SET status = ? WHERE id = ?', [status, req.params.id]);
    res.json({ message: 'Nurse status updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { status, burnout_score, current_hours_this_week } = req.body;
    const updates = [];
    const values = [];
    if (status !== undefined) { updates.push('status = ?'); values.push(status); }
    if (burnout_score !== undefined) { updates.push('burnout_score = ?'); values.push(burnout_score); }
    if (current_hours_this_week !== undefined) { updates.push('current_hours_this_week = ?'); values.push(current_hours_this_week); }
    values.push(req.params.id);
    await db.query(`UPDATE nurses SET ${updates.join(', ')} WHERE id = ?`, values);
    res.json({ message: 'Nurse updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
