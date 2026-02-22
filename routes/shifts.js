const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', async (req, res) => {
  try {
    const [shifts] = await db.query(`
      SELECT s.*, n.name as nurse_name FROM shifts s 
      JOIN nurses n ON s.nurse_id = n.id 
      ORDER BY s.shift_date DESC
    `);
    res.json(shifts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { nurse_id, shift_date, shift_type, start_time, end_time, hours } = req.body;
    const [result] = await db.query(
      'INSERT INTO shifts (nurse_id, shift_date, shift_type, start_time, end_time, hours) VALUES (?, ?, ?, ?, ?, ?)',
      [nurse_id, shift_date, shift_type, start_time, end_time, hours]
    );
    await db.query('UPDATE nurses SET current_hours_this_week = current_hours_this_week + ? WHERE id = ?', [hours, nurse_id]);
    res.json({ id: result.insertId, message: 'Shift created successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
