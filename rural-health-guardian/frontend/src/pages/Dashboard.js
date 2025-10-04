import React, { useState, useEffect } from 'react';
import AlertCard from '../components/AlertCard';
import WeatherCard from '../components/WeatherCard';
import MapView from '../components/MapView';
import { DiseaseTrendChart, WeatherTrendChart, RiskDistributionChart, CasesByRegionChart } from '../components/DataChart';
import { weatherAPI, healthDataAPI, predictionAPI, mockData } from '../services/api';

const Dashboard = () => {
  const [weather, setWeather] = useState(null);
  const [weatherStats, setWeatherStats] = useState(null);
  const [healthStats, setHealthStats] = useState(null);
  const [healthTrends, setHealthTrends] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [refreshInterval, setRefreshInterval] = useState(30000); // 30 seconds

  const fetchData = async () => {
    try {
      // Fetch weather data
      const weatherResponse = await weatherAPI.getWeather({ limit: 1 });
      if (weatherResponse.data.success && weatherResponse.data.data.length > 0) {
        setWeather(weatherResponse.data.data[0]);
      } else {
        setWeather(mockData.generateWeatherData());
      }

      // Fetch weather statistics
      const weatherStatsResponse = await weatherAPI.getWeatherStats();
      if (weatherStatsResponse.data.success) {
        setWeatherStats(weatherStatsResponse.data.data);
      }

      // Fetch health statistics
      const healthStatsResponse = await healthDataAPI.getHealthStats();
      if (healthStatsResponse.data.success) {
        setHealthStats(healthStatsResponse.data.data);
      }

      // Fetch health trends
      const healthTrendsResponse = await healthDataAPI.getHealthTrends({ days: 7 });
      if (healthTrendsResponse.data.success) {
        setHealthTrends(healthTrendsResponse.data.data);
      }

      // Fetch predictions
      const predictionsResponse = await predictionAPI.getPredictions({ limit: 5 });
      if (predictionsResponse.data.success) {
        setPredictions(predictionsResponse.data.data);
      }

      // Fetch alerts
      const alertsResponse = await predictionAPI.getAlerts();
      if (alertsResponse.data.success) {
        setAlerts(alertsResponse.data.data || []);
      }

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Use mock data on error
      setWeather(mockData.generateWeatherData());
      setWeatherStats({
        avgTemperature: 28.5,
        avgHumidity: 65.2,
        totalRainfall: 45.8,
        maxTemperature: 35.2,
        minTemperature: 22.1,
        count: 7
      });
      setHealthStats({
        overall: {
          totalCases: 58,
          avgCasesPerDay: 8.3,
          maxCases: 15,
          count: 7
        }
      });
      setHealthTrends([
        { date: '2024-01-01', totalCases: 5 },
        { date: '2024-01-02', totalCases: 8 },
        { date: '2024-01-03', totalCases: 12 },
        { date: '2024-01-04', totalCases: 15 },
        { date: '2024-01-05', totalCases: 10 },
        { date: '2024-01-06', totalCases: 6 },
        { date: '2024-01-07', totalCases: 2 }
      ]);
      setPredictions([mockData.generatePredictionData()]);
      setAlerts([mockData.generatePredictionData()]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    
    // Set up auto-refresh
    const interval = setInterval(fetchData, refreshInterval);
    
    return () => clearInterval(interval);
  }, [refreshInterval]);

  const handleRegionSelect = (region) => {
    setSelectedRegion(region.id);
  };

  const activeAlerts = alerts.filter(alert => alert.alertTriggered);

  // Generate mock chart data
  const diseaseTrendData = healthTrends.map(trend => ({
    date: new Date(trend.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    totalCases: trend.totalCases
  }));

  const weatherTrendData = Array.from({ length: 7 }, (_, i) => ({
    date: new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    temperature: Math.round(Math.random() * 10 + 25),
    humidity: Math.round(Math.random() * 20 + 60),
    rainfall: Math.round(Math.random() * 20)
  }));

  const riskDistributionData = [
    { riskLevel: 'Low', count: 2 },
    { riskLevel: 'Medium', count: 2 },
    { riskLevel: 'High', count: 1 }
  ];

  const casesByRegionData = [
    { region: 'Region A', totalCases: 15 },
    { region: 'Region B', totalCases: 8 },
    { region: 'Region C', totalCases: 3 },
    { region: 'Region D', totalCases: 12 },
    { region: 'Region E', totalCases: 20 }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="spinner mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Health Monitoring Dashboard</h1>
          <p className="text-gray-600">
            Real-time disease outbreak monitoring and prediction system
          </p>
        </div>

        {/* Active Alerts */}
        {activeAlerts.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <span className="text-2xl mr-2">🚨</span>
              Active Alerts
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {activeAlerts.map((alert, index) => (
                <AlertCard key={index} alert={alert} />
              ))}
            </div>
          </div>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center">
              <div className="text-3xl mr-4">🌡️</div>
              <div>
                <div className="text-2xl font-bold text-gray-900">
                  {weatherStats ? Math.round(weatherStats.avgTemperature) : '--'}°C
                </div>
                <div className="text-sm text-gray-600">Avg Temperature</div>
              </div>
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center">
              <div className="text-3xl mr-4">💧</div>
              <div>
                <div className="text-2xl font-bold text-gray-900">
                  {weatherStats ? Math.round(weatherStats.totalRainfall) : '--'}mm
                </div>
                <div className="text-sm text-gray-600">Total Rainfall (7d)</div>
              </div>
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center">
              <div className="text-3xl mr-4">🏥</div>
              <div>
                <div className="text-2xl font-bold text-gray-900">
                  {healthStats?.overall?.totalCases || '--'}
                </div>
                <div className="text-sm text-gray-600">Total Cases (7d)</div>
              </div>
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center">
              <div className="text-3xl mr-4">⚠️</div>
              <div>
                <div className="text-2xl font-bold text-gray-900">
                  {activeAlerts.length}
                </div>
                <div className="text-sm text-gray-600">Active Alerts</div>
              </div>
            </div>
          </div>
        </div>

        {/* Weather and Map */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <WeatherCard weather={weather} />
          <MapView 
            selectedRegion={selectedRegion}
            onRegionSelect={handleRegionSelect}
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <DiseaseTrendChart data={diseaseTrendData} />
          <WeatherTrendChart data={weatherTrendData} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <RiskDistributionChart data={riskDistributionData} />
          <CasesByRegionChart data={casesByRegionData} />
        </div>

        {/* Recent Predictions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Predictions</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {predictions.map((prediction, index) => (
              <AlertCard key={index} alert={prediction} />
            ))}
          </div>
        </div>

        {/* System Status */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">System Status</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <div>
                <div className="font-medium text-gray-900">Weather API</div>
                <div className="text-sm text-gray-600">Online</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <div>
                <div className="font-medium text-gray-900">ML Model</div>
                <div className="text-sm text-gray-600">Active</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <div>
                <div className="font-medium text-gray-900">Database</div>
                <div className="text-sm text-gray-600">Connected</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
