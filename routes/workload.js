const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/optimize', async (req, res) => {
  try {
    const [nurses] = await db.query('SELECT * FROM nurses WHERE status = "available"');
    const [patients] = await db.query('SELECT * FROM patients WHERE status = "admitted"');
    
    const acuityWeights = { low: 1, medium: 2, high: 3, critical: 4 };
    const totalCareHours = patients.reduce((sum, p) => sum + parseFloat(p.care_hours_required), 0);
    const availableNurses = nurses.filter(n => n.current_hours_this_week < n.max_hours_per_week);
    
    const recommendations = availableNurses.map(nurse => {
      const remainingHours = nurse.max_hours_per_week - nurse.current_hours_this_week;
      const recommendedPatients = Math.floor(remainingHours / 8);
      return { nurse_id: nurse.id, nurse_name: nurse.name, recommended_patients: recommendedPatients, remaining_hours: remainingHours };
    });
    
    res.json({ total_care_hours: totalCareHours, available_nurses: availableNurses.length, recommendations });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/assign', async (req, res) => {
  try {
    const { nurse_id, patient_id, shift_id } = req.body;
    const [result] = await db.query(
      'INSERT INTO assignments (nurse_id, patient_id, shift_id) VALUES (?, ?, ?)',
      [nurse_id, patient_id, shift_id]
    );
    res.json({ id: result.insertId, message: 'Assignment created successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
