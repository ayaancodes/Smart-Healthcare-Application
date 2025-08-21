const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient'); // Importing the Patient model

// Route to get aggregated patient data (non-sensitive)
router.get('/aggregates', async (req, res) => {
    try {
        // Count the total number of patient documents in the database
        const totalPatients = await Patient.countDocuments();

        // Aggregate the total number of patients grouped by gender
        const totalByGender = await Patient.aggregate([
            { $group: { _id: '$gender', count: { $sum: 1 } } }
        ]);

        // Aggregate the total number of patients grouped by camp
        const totalByCamp = await Patient.aggregate([
            { $group: { _id: '$camp', count: { $sum: 1 } } }
        ]);

        // Respond with the aggregated results as JSON
        res.json({
            totalPatients,
            genderBreakdown: totalByGender,
            campBreakdown: totalByCamp
        });
    } catch (err) {
        // Handle any errors that occur during aggregation
        res.status(500).json({ error: 'Failed to fetch aggregated data' });
    }
});