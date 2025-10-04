const express = require('express');
const router = express.Router();
const Prediction = require('../models/Prediction');
const WeatherData = require('../models/WeatherData');
const HealthData = require('../models/HealthData');
const axios = require('axios');
require('dotenv').config({ path: '../config.env' });

// POST /api/predict - Get ML prediction for disease outbreak risk
router.post('/', async (req, res) => {
  try {
    const { region, diseaseType = 'waterborne' } = req.body;
    
    if (!region) {
      return res.status(400).json({
        success: false,
        message: 'Region is required for prediction'
      });
    }
    
    // Get recent weather data (last 7 days)
    const weatherData = await WeatherData
      .find({ region })
      .sort({ timestamp: -1 })
      .limit(7);
    
    // Get recent health data (last 30 days)
    const healthData = await HealthData
      .find({ region, diseaseType })
      .sort({ timestamp: -1 })
      .limit(30);
    
    if (weatherData.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No weather data available for prediction'
      });
    }
    
    // Prepare data for ML model
    const latestWeather = weatherData[0];
    const avgWeather = {
      temperature: weatherData.reduce((sum, w) => sum + w.temperature, 0) / weatherData.length,
      humidity: weatherData.reduce((sum, w) => sum + w.humidity, 0) / weatherData.length,
      rainfall: weatherData.reduce((sum, w) => sum + w.rainfall, 0) / weatherData.length
    };
    
    const recentCases = healthData.reduce((sum, h) => sum + h.caseCount, 0);
    const caseTrend = healthData.length > 1 ? 
      (healthData[0].caseCount - healthData[healthData.length - 1].caseCount) / healthData.length : 0;
    
    const predictionData = {
      region,
      diseaseType,
      weather: {
        temperature: latestWeather.temperature,
        humidity: latestWeather.humidity,
        rainfall: latestWeather.rainfall,
        avgTemperature: avgWeather.temperature,
        avgHumidity: avgWeather.humidity,
        avgRainfall: avgWeather.rainfall
      },
      health: {
        recentCases,
        caseTrend,
        dataPoints: healthData.length
      },
      mobility: {
        populationDensity: Math.random() * 1000 + 100, // Mock data
        travelFrequency: Math.random() * 10 + 1
      },
      healthFacilities: {
        facilityCount: Math.floor(Math.random() * 5) + 1, // Mock data
        bedAvailability: Math.random() * 100
      }
    };
    
    try {
      // Call ML model
      const mlResponse = await axios.post(`${process.env.ML_MODEL_URL}/predict`, predictionData);
      const { risk, probability, confidence = 0.8 } = mlResponse.data;
      
      // Store prediction in database
      const prediction = new Prediction({
        region,
        diseaseType,
        riskLevel: risk,
        probability,
        confidence,
        contributingFactors: {
          weather: {
            temperature: latestWeather.temperature,
            humidity: latestWeather.humidity,
            rainfall: latestWeather.rainfall
          },
          mobility: predictionData.mobility,
          healthFacilities: predictionData.healthFacilities
        },
        validUntil: new Date(Date.now() + 24 * 60 * 60 * 1000), // Valid for 24 hours
        recommendations: generateRecommendations(risk, latestWeather, recentCases),
        alertTriggered: probability > 0.7
      });
      
      await prediction.save();
      
      res.json({
        success: true,
        data: {
          risk,
          probability,
          confidence,
          region,
          diseaseType,
          alertTriggered: probability > 0.7,
          recommendations: prediction.recommendations,
          contributingFactors: prediction.contributingFactors,
          validUntil: prediction.validUntil
        }
      });
      
    } catch (mlError) {
      console.log('ML model not available, using mock prediction');
      
      // Mock prediction when ML model is not available
      const mockRisk = generateMockRisk(latestWeather, recentCases, caseTrend);
      const mockProbability = Math.random() * 0.8 + 0.2;
      
      const prediction = new Prediction({
        region,
        diseaseType,
        riskLevel: mockRisk,
        probability: mockProbability,
        confidence: 0.6,
        contributingFactors: {
          weather: {
            temperature: latestWeather.temperature,
            humidity: latestWeather.humidity,
            rainfall: latestWeather.rainfall
          },
          mobility: predictionData.mobility,
          healthFacilities: predictionData.healthFacilities
        },
        validUntil: new Date(Date.now() + 24 * 60 * 60 * 1000),
        recommendations: generateRecommendations(mockRisk, latestWeather, recentCases),
        alertTriggered: mockProbability > 0.7
      });
      
      await prediction.save();
      
      res.json({
        success: true,
        data: {
          risk: mockRisk,
          probability: mockProbability,
          confidence: 0.6,
          region,
          diseaseType,
          alertTriggered: mockProbability > 0.7,
          recommendations: prediction.recommendations,
          contributingFactors: prediction.contributingFactors,
          validUntil: prediction.validUntil,
          note: 'Mock prediction - ML model not available'
        }
      });
    }
    
  } catch (error) {
    console.error('Error generating prediction:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to generate prediction',
      error: error.message
    });
  }
});

// GET /api/predict - Get recent predictions
router.get('/', async (req, res) => {
  try {
    const { region, limit = 10 } = req.query;
    
    let query = {};
    if (region) {
      query.region = region;
    }
    
    const predictions = await Prediction
      .find(query)
      .sort({ predictionDate: -1 })
      .limit(parseInt(limit));
    
    res.json({
      success: true,
      data: predictions,
      count: predictions.length
    });
  } catch (error) {
    console.error('Error fetching predictions:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch predictions',
      error: error.message
    });
  }
});

// GET /api/predict/alerts - Get active alerts
router.get('/alerts', async (req, res) => {
  try {
    const alerts = await Prediction
      .find({ 
        alertTriggered: true,
        validUntil: { $gt: new Date() }
      })
      .sort({ predictionDate: -1 });
    
    res.json({
      success: true,
      data: alerts,
      count: alerts.length
    });
  } catch (error) {
    console.error('Error fetching alerts:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch alerts',
      error: error.message
    });
  }
});

// Helper function to generate mock risk level
function generateMockRisk(weather, recentCases, caseTrend) {
  let riskScore = 0;
  
  // Weather factors
  if (weather.rainfall > 20) riskScore += 2;
  if (weather.humidity > 70) riskScore += 1;
  if (weather.temperature > 30) riskScore += 1;
  
  // Health factors
  if (recentCases > 10) riskScore += 2;
  if (caseTrend > 0) riskScore += 1;
  
  if (riskScore >= 4) return 'High';
  if (riskScore >= 2) return 'Medium';
  return 'Low';
}

// Helper function to generate recommendations
function generateRecommendations(risk, weather, recentCases) {
  const recommendations = [];
  
  if (risk === 'High') {
    recommendations.push('🚨 Immediate action required - High outbreak risk detected');
    recommendations.push('Increase surveillance and monitoring');
    recommendations.push('Prepare emergency response teams');
  } else if (risk === 'Medium') {
    recommendations.push('⚠️ Enhanced monitoring recommended');
    recommendations.push('Review prevention measures');
  } else {
    recommendations.push('✅ Continue routine monitoring');
    recommendations.push('Maintain current prevention protocols');
  }
  
  if (weather.rainfall > 15) {
    recommendations.push('💧 High rainfall detected - monitor water quality');
  }
  
  if (weather.humidity > 70) {
    recommendations.push('🌡️ High humidity - increase vector control measures');
  }
  
  if (recentCases > 5) {
    recommendations.push('📊 Recent cases detected - investigate potential sources');
  }
  
  return recommendations;
}

module.exports = router;
