const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  name: String,
  dob: Date,
  gender: String,
  email: String,
  phone: String,
  address: String,
  villageId: String,
  camp: String,
  createdAt: {
    type: Date,
    default: Date.now
  },

  // Ophthalmology History
  visionLoss: {
    present: Boolean,
    eye: String,         // R, L, Both
    onset: String,       // Sudden, Gradual
    pain: Boolean,
    duration: String     // <2, 2-5, 5+
  },

  redness: {
    present: Boolean,
    eye: String,
    onset: String,
    pain: Boolean,
    duration: String     // <1, 1-4, 4+
  },

  watering: {
    present: Boolean,
    eye: String,
    onset: String,
    pain: Boolean,
    duration: String     // <1, 1-4, 4+
  },

  dischargeType: String, // Clear, Sticky (optional field)

  itching: {
    present: Boolean,
    eye: String,
    duration: String
  },

  pain: {
    present: Boolean,
    eye: String,
    onset: String,
    duration: String
  },

  // Systemic History
  systemicHistory: {
    htn: Boolean,
    dm: Boolean,
    heartDisease: Boolean
  },

  // Allergy History
  allergies: {
    drops: Boolean,
    tablets: Boolean,
    seasonal: Boolean
  },

  // Contact Lenses
  contactLenses: {
    use: Boolean,
    years: Number,
    frequency: String   // Daily, Non-daily
  },

  // Eye Surgery History
  eyeSurgery: {
    cataractOrInjury: Boolean,
    retinalLaser: Boolean
  }
});

module.exports = mongoose.model('Patient', patientSchema);
