import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AlertCard from '../components/AlertCard';
import WeatherCard from '../components/WeatherCard';
import MapView from '../components/MapView';
import { weatherAPI, predictionAPI, mockData } from '../services/api';

const Home = () => {
  const [weather, setWeather] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedRegion, setSelectedRegion] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch weather data
        const weatherResponse = await weatherAPI.getWeather({ limit: 1 });
        if (weatherResponse.data.success && weatherResponse.data.data.length > 0) {
          setWeather(weatherResponse.data.data[0]);
        } else {
          // Use mock data if no real data available
          setWeather(mockData.generateWeatherData());
        }

        // Fetch alerts
        const alertsResponse = await predictionAPI.getAlerts();
        if (alertsResponse.data.success) {
          setAlerts(alertsResponse.data.data || []);
        } else {
          // Use mock data
          setAlerts([mockData.generatePredictionData()]);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        // Use mock data on error
        setWeather(mockData.generateWeatherData());
        setAlerts([mockData.generatePredictionData()]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleRegionSelect = (region) => {
    setSelectedRegion(region.id);
  };

  const activeAlerts = alerts.filter(alert => alert.alertTriggered);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Rural Health Guardian
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Disease Outbreak Early Warning System
            </p>
            <p className="text-lg mb-8 text-primary-200 max-w-3xl mx-auto">
              Protecting rural communities through AI-powered disease outbreak prediction, 
              real-time monitoring, and early warning alerts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/dashboard"
                className="bg-white text-primary-600 hover:bg-primary-50 font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
              >
                View Dashboard
              </Link>
              <Link
                to="/about"
                className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Active Alerts Section */}
      {activeAlerts.length > 0 && (
        <div className="bg-red-50 border-b border-red-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h2 className="text-2xl font-bold text-red-800 mb-6 flex items-center">
              <span className="text-3xl mr-3 animate-pulse">🚨</span>
              Active Alerts
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {activeAlerts.slice(0, 2).map((alert, index) => (
                <AlertCard key={index} alert={alert} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="card text-center">
            <div className="text-3xl mb-2">🏥</div>
            <div className="text-2xl font-bold text-gray-900">5</div>
            <div className="text-sm text-gray-600">Monitored Regions</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl mb-2">📊</div>
            <div className="text-2xl font-bold text-gray-900">24/7</div>
            <div className="text-sm text-gray-600">Real-time Monitoring</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl mb-2">🤖</div>
            <div className="text-2xl font-bold text-gray-900">AI</div>
            <div className="text-sm text-gray-600">Powered Predictions</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl mb-2">⚡</div>
            <div className="text-2xl font-bold text-gray-900">Fast</div>
            <div className="text-sm text-gray-600">Early Warnings</div>
          </div>
        </div>

        {/* Weather and Map Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <WeatherCard weather={weather} isLoading={isLoading} />
          <MapView 
            selectedRegion={selectedRegion}
            onRegionSelect={handleRegionSelect}
          />
        </div>

        {/* Features Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="text-4xl mb-4">🌡️</div>
              <h3 className="text-xl font-semibold mb-3">Weather Monitoring</h3>
              <p className="text-gray-600">
                Real-time weather data collection and analysis to identify 
                conditions that may contribute to disease outbreaks.
              </p>
            </div>
            <div className="card text-center">
              <div className="text-4xl mb-4">🧠</div>
              <h3 className="text-xl font-semibold mb-3">AI Predictions</h3>
              <p className="text-gray-600">
                Machine learning models analyze multiple data sources to 
                predict potential disease outbreaks before they occur.
              </p>
            </div>
            <div className="card text-center">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-xl font-semibold mb-3">Real-time Alerts</h3>
              <p className="text-gray-600">
                Instant notifications and alerts when high-risk conditions 
                are detected, enabling rapid response.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-primary-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Protect Your Community?
          </h2>
          <p className="text-gray-600 mb-6">
            Access real-time monitoring, AI-powered predictions, and comprehensive 
            health data analysis for your region.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/dashboard"
              className="btn-primary"
            >
              Access Dashboard
            </Link>
            <Link
              to="/reports"
              className="btn-secondary"
            >
              View Reports
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
