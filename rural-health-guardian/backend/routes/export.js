const express = require('express');
const router = express.Router();
const WeatherData = require('../models/WeatherData');
const HealthData = require('../models/HealthData');
const Prediction = require('../models/Prediction');
const createCsvWriter = require('csv-writer').createObjectCsvWriter;
const path = require('path');
const fs = require('fs');

// GET /api/export/weather - Export weather data as CSV
router.get('/weather', async (req, res) => {
  try {
    const { region, startDate, endDate } = req.query;
    
    let query = {};
    if (region) query.region = region;
    if (startDate || endDate) {
      query.timestamp = {};
      if (startDate) query.timestamp.$gte = new Date(startDate);
      if (endDate) query.timestamp.$lte = new Date(endDate);
    }
    
    const weatherData = await WeatherData.find(query).sort({ timestamp: -1 });
    
    const csvWriter = createCsvWriter({
      path: 'temp_weather_export.csv',
      header: [
        { id: 'region', title: 'Region' },
        { id: 'temperature', title: 'Temperature (°C)' },
        { id: 'humidity', title: 'Humidity (%)' },
        { id: 'rainfall', title: 'Rainfall (mm)' },
        { id: 'windSpeed', title: 'Wind Speed (km/h)' },
        { id: 'pressure', title: 'Pressure (hPa)' },
        { id: 'weatherCondition', title: 'Weather Condition' },
        { id: 'timestamp', title: 'Timestamp' },
        { id: 'coordinates.lat', title: 'Latitude' },
        { id: 'coordinates.lng', title: 'Longitude' }
      ]
    });
    
    await csvWriter.writeRecords(weatherData);
    
    res.download('temp_weather_export.csv', 'weather_data.csv', (err) => {
      if (err) {
        console.error('Error downloading file:', err);
      }
      // Clean up temporary file
      fs.unlink('temp_weather_export.csv', (unlinkErr) => {
        if (unlinkErr) console.error('Error deleting temp file:', unlinkErr);
      });
    });
    
  } catch (error) {
    console.error('Error exporting weather data:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to export weather data',
      error: error.message
    });
  }
});

// GET /api/export/health - Export health data as CSV
router.get('/health', async (req, res) => {
  try {
    const { region, diseaseType, startDate, endDate } = req.query;
    
    let query = {};
    if (region) query.region = region;
    if (diseaseType) query.diseaseType = diseaseType;
    if (startDate || endDate) {
      query.timestamp = {};
      if (startDate) query.timestamp.$gte = new Date(startDate);
      if (endDate) query.timestamp.$lte = new Date(endDate);
    }
    
    const healthData = await HealthData.find(query).sort({ timestamp: -1 });
    
    const csvWriter = createCsvWriter({
      path: 'temp_health_export.csv',
      header: [
        { id: 'region', title: 'Region' },
        { id: 'diseaseType', title: 'Disease Type' },
        { id: 'caseCount', title: 'Case Count' },
        { id: 'severity', title: 'Severity' },
        { id: 'ageGroup', title: 'Age Group' },
        { id: 'gender', title: 'Gender' },
        { id: 'treatmentStatus', title: 'Treatment Status' },
        { id: 'reportedBy', title: 'Reported By' },
        { id: 'timestamp', title: 'Timestamp' },
        { id: 'coordinates.lat', title: 'Latitude' },
        { id: 'coordinates.lng', title: 'Longitude' },
        { id: 'notes', title: 'Notes' }
      ]
    });
    
    await csvWriter.writeRecords(healthData);
    
    res.download('temp_health_export.csv', 'health_data.csv', (err) => {
      if (err) {
        console.error('Error downloading file:', err);
      }
      // Clean up temporary file
      fs.unlink('temp_health_export.csv', (unlinkErr) => {
        if (unlinkErr) console.error('Error deleting temp file:', unlinkErr);
      });
    });
    
  } catch (error) {
    console.error('Error exporting health data:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to export health data',
      error: error.message
    });
  }
});

// GET /api/export/predictions - Export predictions as CSV
router.get('/predictions', async (req, res) => {
  try {
    const { region, startDate, endDate } = req.query;
    
    let query = {};
    if (region) query.region = region;
    if (startDate || endDate) {
      query.predictionDate = {};
      if (startDate) query.predictionDate.$gte = new Date(startDate);
      if (endDate) query.predictionDate.$lte = new Date(endDate);
    }
    
    const predictions = await Prediction.find(query).sort({ predictionDate: -1 });
    
    const csvWriter = createCsvWriter({
      path: 'temp_predictions_export.csv',
      header: [
        { id: 'region', title: 'Region' },
        { id: 'riskLevel', title: 'Risk Level' },
        { id: 'probability', title: 'Probability' },
        { id: 'diseaseType', title: 'Disease Type' },
        { id: 'confidence', title: 'Confidence' },
        { id: 'contributingFactors.weather.temperature', title: 'Temperature' },
        { id: 'contributingFactors.weather.humidity', title: 'Humidity' },
        { id: 'contributingFactors.weather.rainfall', title: 'Rainfall' },
        { id: 'contributingFactors.mobility.populationDensity', title: 'Population Density' },
        { id: 'contributingFactors.healthFacilities.facilityCount', title: 'Facility Count' },
        { id: 'predictionDate', title: 'Prediction Date' },
        { id: 'validUntil', title: 'Valid Until' },
        { id: 'alertTriggered', title: 'Alert Triggered' }
      ]
    });
    
    await csvWriter.writeRecords(predictions);
    
    res.download('temp_predictions_export.csv', 'predictions_data.csv', (err) => {
      if (err) {
        console.error('Error downloading file:', err);
      }
      // Clean up temporary file
      fs.unlink('temp_predictions_export.csv', (unlinkErr) => {
        if (unlinkErr) console.error('Error deleting temp file:', unlinkErr);
      });
    });
    
  } catch (error) {
    console.error('Error exporting predictions:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to export predictions',
      error: error.message
    });
  }
});

// GET /api/export/combined - Export combined data for Power BI
router.get('/combined', async (req, res) => {
  try {
    const { region, days = 30 } = req.query;
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));
    
    let weatherQuery = { timestamp: { $gte: startDate } };
    let healthQuery = { timestamp: { $gte: startDate } };
    let predictionQuery = { predictionDate: { $gte: startDate } };
    
    if (region) {
      weatherQuery.region = region;
      healthQuery.region = region;
      predictionQuery.region = region;
    }
    
    const [weatherData, healthData, predictions] = await Promise.all([
      WeatherData.find(weatherQuery).sort({ timestamp: -1 }),
      HealthData.find(healthQuery).sort({ timestamp: -1 }),
      Prediction.find(predictionQuery).sort({ predictionDate: -1 })
    ]);
    
    // Create combined dataset for Power BI
    const combinedData = [];
    
    // Add weather data
    weatherData.forEach(weather => {
      combinedData.push({
        date: weather.timestamp.toISOString().split('T')[0],
        region: weather.region,
        dataType: 'Weather',
        temperature: weather.temperature,
        humidity: weather.humidity,
        rainfall: weather.rainfall,
        windSpeed: weather.windSpeed,
        pressure: weather.pressure,
        weatherCondition: weather.weatherCondition,
        caseCount: null,
        diseaseType: null,
        severity: null,
        riskLevel: null,
        probability: null
      });
    });
    
    // Add health data
    healthData.forEach(health => {
      combinedData.push({
        date: health.timestamp.toISOString().split('T')[0],
        region: health.region,
        dataType: 'Health',
        temperature: null,
        humidity: null,
        rainfall: null,
        windSpeed: null,
        pressure: null,
        weatherCondition: null,
        caseCount: health.caseCount,
        diseaseType: health.diseaseType,
        severity: health.severity,
        riskLevel: null,
        probability: null
      });
    });
    
    // Add prediction data
    predictions.forEach(prediction => {
      combinedData.push({
        date: prediction.predictionDate.toISOString().split('T')[0],
        region: prediction.region,
        dataType: 'Prediction',
        temperature: prediction.contributingFactors.weather.temperature,
        humidity: prediction.contributingFactors.weather.humidity,
        rainfall: prediction.contributingFactors.weather.rainfall,
        windSpeed: null,
        pressure: null,
        weatherCondition: null,
        caseCount: null,
        diseaseType: prediction.diseaseType,
        severity: null,
        riskLevel: prediction.riskLevel,
        probability: prediction.probability
      });
    });
    
    const csvWriter = createCsvWriter({
      path: 'temp_combined_export.csv',
      header: [
        { id: 'date', title: 'Date' },
        { id: 'region', title: 'Region' },
        { id: 'dataType', title: 'Data Type' },
        { id: 'temperature', title: 'Temperature (°C)' },
        { id: 'humidity', title: 'Humidity (%)' },
        { id: 'rainfall', title: 'Rainfall (mm)' },
        { id: 'windSpeed', title: 'Wind Speed (km/h)' },
        { id: 'pressure', title: 'Pressure (hPa)' },
        { id: 'weatherCondition', title: 'Weather Condition' },
        { id: 'caseCount', title: 'Case Count' },
        { id: 'diseaseType', title: 'Disease Type' },
        { id: 'severity', title: 'Severity' },
        { id: 'riskLevel', title: 'Risk Level' },
        { id: 'probability', title: 'Probability' }
      ]
    });
    
    await csvWriter.writeRecords(combinedData);
    
    res.download('temp_combined_export.csv', 'rural_health_guardian_data.csv', (err) => {
      if (err) {
        console.error('Error downloading file:', err);
      }
      // Clean up temporary file
      fs.unlink('temp_combined_export.csv', (unlinkErr) => {
        if (unlinkErr) console.error('Error deleting temp file:', unlinkErr);
      });
    });
    
  } catch (error) {
    console.error('Error exporting combined data:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to export combined data',
      error: error.message
    });
  }
});

module.exports = router;
