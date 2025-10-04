const mongoose = require('mongoose');

// Health data schema for storing disease case information
const healthDataSchema = new mongoose.Schema({
  region: {
    type: String,
    required: true,
    index: true
  },
  diseaseType: {
    type: String,
    required: true,
    enum: ['waterborne', 'vector-borne', 'respiratory', 'other']
  },
  caseCount: {
    type: Number,
    required: true,
    min: 0
  },
  severity: {
    type: String,
    required: true,
    enum: ['mild', 'moderate', 'severe', 'critical']
  },
  ageGroup: {
    type: String,
    enum: ['0-5', '6-17', '18-45', '46-65', '65+']
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'other']
  },
  symptoms: [String],
  treatmentStatus: {
    type: String,
    enum: ['untreated', 'under-treatment', 'recovered', 'deceased']
  },
  reportedBy: {
    type: String,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  },
  coordinates: {
    lat: Number,
    lng: Number
  },
  notes: String
}, {
  timestamps: true
});

// Index for efficient querying by region, disease type, and timestamp
healthDataSchema.index({ region: 1, diseaseType: 1, timestamp: -1 });

module.exports = mongoose.model('HealthData', healthDataSchema);
