const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/dashboard', async (req, res) => {
  try {
    const [nurses] = await db.query('SELECT COUNT(*) as total, AVG(burnout_score) as avg_burnout FROM nurses');
    const [patients] = await db.query('SELECT COUNT(*) as total FROM patients WHERE status = "admitted"');
    const [shifts] = await db.query('SELECT COUNT(*) as total FROM shifts WHERE status = "scheduled"');
    const [workload] = await db.query('SELECT AVG(current_hours_this_week) as avg_hours FROM nurses');
    
    res.json({
      total_nurses: nurses[0].total,
      avg_burnout: parseFloat(nurses[0].avg_burnout || 0).toFixed(2),
      total_patients: patients[0].total,
      scheduled_shifts: shifts[0].total,
      avg_hours_per_nurse: parseFloat(workload[0].avg_hours || 0).toFixed(2)
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
