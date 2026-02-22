const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const nurseRoutes = require('./routes/nurses');
const patientRoutes = require('./routes/patients');
const shiftRoutes = require('./routes/shifts');
const workloadRoutes = require('./routes/workload');
const analyticsRoutes = require('./routes/analytics');
const authRoutes = require('./routes/auth');

app.use('/api/auth', authRoutes);
app.use('/api/nurses', nurseRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/shifts', shiftRoutes);
app.use('/api/workload', workloadRoutes);
app.use('/api/analytics', analyticsRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
