const mongoose = require('mongoose');

// Weather data schema for storing meteorological information
const weatherDataSchema = new mongoose.Schema({
  region: {
    type: String,
    required: true,
    index: true
  },
  temperature: {
    type: Number,
    required: true
  },
  humidity: {
    type: Number,
    required: true
  },
  rainfall: {
    type: Number,
    required: true
  },
  windSpeed: {
    type: Number,
    required: true
  },
  pressure: {
    type: Number,
    required: true
  },
  weatherCondition: {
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
  }
}, {
  timestamps: true
});

// Index for efficient querying by region and timestamp
weatherDataSchema.index({ region: 1, timestamp: -1 });

module.exports = mongoose.model('WeatherData', weatherDataSchema);
