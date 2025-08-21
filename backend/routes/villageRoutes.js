const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient');

// Fetch patients by villageId
router.get('/villages', async (req, res) => {
    try {
      const villages = await Patient.aggregate([
        {
          $group: {
            _id: "$villageId",
          }
        },
        {
          $project: {
            _id: 0,
            villageId: "$_id"
          }
        },
        {
          $sort: { villageId: 1 }
        }
      ]);
  
      const villageIds = villages.map(v => v.villageId);
      res.json(villageIds);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

//  NEW ROUTE: Fetch count of patients with specific symptom
router.get('/village/symptom', async (req, res) => {
    try {
        const { villageId, symptom } = req.query;

        if (!villageId || !symptom) {
            return res.status(400).json({ error: 'villageId and symptom are required' });
        }

        const count = await Patient.countDocuments({
            villageId: villageId,
            [`${symptom}.present`]: true
        });

        res.json({
            villageId,
            symptom,
            count
        });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});


module.exports = router;
