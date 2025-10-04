const mongoose = require('mongoose');

// Prediction schema for storing ML model predictions
const predictionSchema = new mongoose.Schema({
  region: {
    type: String,
    required: true,
    index: true
  },
  riskLevel: {
    type: String,
    required: true,
    enum: ['Low', 'Medium', 'High', 'Critical']
  },
  probability: {
    type: Number,
    required: true,
    min: 0,
    max: 1
  },
  diseaseType: {
    type: String,
    required: true,
    enum: ['waterborne', 'vector-borne', 'respiratory', 'other']
  },
  contributingFactors: {
    weather: {
      temperature: Number,
      humidity: Number,
      rainfall: Number
    },
    mobility: {
      populationDensity: Number,
      travelFrequency: Number
    },
    healthFacilities: {
      facilityCount: Number,
      bedAvailability: Number
    }
  },
  predictionDate: {
    type: Date,
    default: Date.now,
    index: true
  },
  validUntil: {
    type: Date,
    required: true
  },
  confidence: {
    type: Number,
    min: 0,
    max: 1
  },
  recommendations: [String],
  alertTriggered: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Index for efficient querying by region and prediction date
predictionSchema.index({ region: 1, predictionDate: -1 });

module.exports = mongoose.model('Prediction', predictionSchema);
