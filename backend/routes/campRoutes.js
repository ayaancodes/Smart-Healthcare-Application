const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient');

/**
 * GET all patients for a specific camp (if camp query is provided),
 * or all patients otherwise. You can also limit or sort results as needed.
 */
router.get('/', async (req, res) => {
    try {
        const { camp } = req.query; //
        let filter = {};

        if (camp) {
            filter.camp = camp; 
        }

        // You can remove or customize the .limit(...) and .sort(...)
        const patients = await Patient.find(filter).sort({ createdAt: -1 });
        res.json(patients);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch patients by camp' });
    }
});

module.exports = router;
