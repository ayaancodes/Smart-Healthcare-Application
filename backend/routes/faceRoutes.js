const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

const faceSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  descriptor: { type: [Number], required: true }
});

const Face = mongoose.model('Face', faceSchema);

router.post('/', async (req, res) => {
  const { email, descriptor } = req.body;
  if (!email || !descriptor) {
    return res.status(400).json({ error: 'Email and descriptor are required' });
  }

  try {
    const existing = await Face.findOne({ email });

    if (existing) {
      // Update existing descriptor
      existing.descriptor = descriptor;
      await existing.save();
    } else {
      // Create new record
      const face = new Face({ email, descriptor });
      await face.save();
    }

    res.status(201).json({ message: 'Face data saved successfully' });
  } catch (error) {
    console.error('Error saving face data:', error);
    res.status(500).json({ error: 'Failed to save face data' });
  }
});

// Fetch face descriptor by email
router.get('/', async (req, res) => {
  const { email } = req.query;
  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  try {
    const face = await Face.findOne({ email });
    if (!face) {
      return res.status(404).json({ error: 'No face data found for this user' });
    }

    res.json(face);
  } catch (error) {
    console.error('Error fetching face data:', error);
    res.status(500).json({ error: 'Failed to fetch face data' });
  }
});

module.exports = router;
