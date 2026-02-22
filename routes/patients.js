const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', async (req, res) => {
  try {
    const [patients] = await db.query('SELECT * FROM patients WHERE status = "admitted"');
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, acuity_level, care_hours_required } = req.body;
    const [result] = await db.query(
      'INSERT INTO patients (name, acuity_level, care_hours_required) VALUES (?, ?, ?)',
      [name, acuity_level, care_hours_required]
    );
    res.json({ id: result.insertId, message: 'Patient added successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id/discharge', async (req, res) => {
  try {
    await db.query('UPDATE patients SET status = "discharged" WHERE id = ?', [req.params.id]);
    res.json({ message: 'Patient discharged successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
