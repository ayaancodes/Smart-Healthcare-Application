const express = require('express');
const Patient = require('../models/Patient');

const router = express.Router();

// ✅ Get last 10 registered patients (all or by camp)
router.get('/', async (req, res) => {
    try {
        const { camp } = req.query; // Optional query parameter for filtering by camp

        let query = {};
        if (camp) {
            query.camp = camp; // Filter by camp if provided
        }

        const patients = await Patient.find(query).sort({ createdAt: -1 }).limit(10);
        res.json(patients);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch patients' });
    }
});

// GET /search?name=NameToFind
router.get('/search', async (req, res) => {
    try {
        const { name } = req.query;
        if (!name) {
            return res.status(400).json({ error: 'Name query parameter is required' });
        }

        // Case-insensitive match on the 'name' field
        const foundPatient = await Patient.findOne({
            name: new RegExp(`^${name}$`, 'i')
        });

        if (!foundPatient) {
            return res.status(404).json({ error: 'Patient not found' });
        }

        res.json(foundPatient);
    } catch (err) {
        res.status(500).json({ error: 'Error searching for patient' });
    }
});

// ✅ Add a new patient
router.post('/', async (req, res) => {
    try {
        const newPatient = new Patient(req.body);
        await newPatient.save();
        res.status(201).json({ message: 'Patient registered successfully', patient: newPatient });
    } catch (err) {
        res.status(400).json({ error: 'Failed to register patient' });
    }
});

module.exports = router;
