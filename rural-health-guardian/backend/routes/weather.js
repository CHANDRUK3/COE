const express = require('express');
const router = express.Router();
const WeatherData = require('../models/WeatherData');
const axios = require('axios');
require('dotenv').config({ path: '../config.env' });

// GET /api/weather - Fetch weather data for a specific region
router.get('/', async (req, res) => {
  try {
    const { region, limit = 10 } = req.query;
    
    let query = {};
    if (region) {
      query.region = region;
    }
    
    const weatherData = await WeatherData
      .find(query)
      .sort({ timestamp: -1 })
      .limit(parseInt(limit));
    
    res.json({
      success: true,
      data: weatherData,
      count: weatherData.length
    });
  } catch (error) {
    console.error('Error fetching weather data:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch weather data',
      error: error.message
    });
  }
});

// POST /api/weather - Store weather data (from OpenWeatherMap API or manual input)
router.post('/', async (req, res) => {
  try {
    const weatherData = new WeatherData(req.body);
    await weatherData.save();
    
    res.status(201).json({
      success: true,
      message: 'Weather data stored successfully',
      data: weatherData
    });
  } catch (error) {
    console.error('Error storing weather data:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to store weather data',
      error: error.message
    });
  }
});

// GET /api/weather/fetch - Fetch current weather from OpenWeatherMap API
router.get('/fetch', async (req, res) => {
  try {
    const { region, lat, lng } = req.query;
    
    if (!lat || !lng) {
      return res.status(400).json({
        success: false,
        message: 'Latitude and longitude are required'
      });
    }
    
    const apiKey = process.env.OPENWEATHER_API_KEY;
    if (!apiKey || apiKey === 'your_openweather_api_key_here') {
      // Return mock data if API key is not configured
      const mockData = {
        region: region || 'Default Region',
        temperature: Math.round(Math.random() * 20 + 15), // 15-35°C
        humidity: Math.round(Math.random() * 40 + 40), // 40-80%
        rainfall: Math.round(Math.random() * 50), // 0-50mm
        windSpeed: Math.round(Math.random() * 20 + 5), // 5-25 km/h
        pressure: Math.round(Math.random() * 200 + 1000), // 1000-1200 hPa
        weatherCondition: ['Clear', 'Cloudy', 'Rainy', 'Stormy'][Math.floor(Math.random() * 4)],
        coordinates: { lat: parseFloat(lat), lng: parseFloat(lng) }
      };
      
      const weatherData = new WeatherData(mockData);
      await weatherData.save();
      
      return res.json({
        success: true,
        message: 'Mock weather data generated and stored',
        data: weatherData
      });
    }
    
    // Fetch from OpenWeatherMap API
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=${apiKey}&units=metric`
    );
    
    const weatherData = new WeatherData({
      region: region || 'Unknown Region',
      temperature: response.data.main.temp,
      humidity: response.data.main.humidity,
      rainfall: response.data.rain ? response.data.rain['1h'] || 0 : 0,
      windSpeed: response.data.wind.speed * 3.6, // Convert m/s to km/h
      pressure: response.data.main.pressure,
      weatherCondition: response.data.weather[0].main,
      coordinates: { lat: parseFloat(lat), lng: parseFloat(lng) }
    });
    
    await weatherData.save();
    
    res.json({
      success: true,
      message: 'Weather data fetched and stored successfully',
      data: weatherData
    });
  } catch (error) {
    console.error('Error fetching weather from API:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch weather data',
      error: error.message
    });
  }
});

// GET /api/weather/stats - Get weather statistics for dashboard
router.get('/stats', async (req, res) => {
  try {
    const { region, days = 7 } = req.query;
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));
    
    let query = { timestamp: { $gte: startDate } };
    if (region) {
      query.region = region;
    }
    
    const stats = await WeatherData.aggregate([
      { $match: query },
      {
        $group: {
          _id: null,
          avgTemperature: { $avg: '$temperature' },
          avgHumidity: { $avg: '$humidity' },
          totalRainfall: { $sum: '$rainfall' },
          maxTemperature: { $max: '$temperature' },
          minTemperature: { $min: '$temperature' },
          count: { $sum: 1 }
        }
      }
    ]);
    
    res.json({
      success: true,
      data: stats[0] || {
        avgTemperature: 0,
        avgHumidity: 0,
        totalRainfall: 0,
        maxTemperature: 0,
        minTemperature: 0,
        count: 0
      }
    });
  } catch (error) {
    console.error('Error fetching weather stats:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch weather statistics',
      error: error.message
    });
  }
});

module.exports = router;
