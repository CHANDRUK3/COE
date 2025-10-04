import React from 'react';

const WeatherCard = ({ weather, isLoading = false }) => {
  if (isLoading) {
    return (
      <div className="card">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            <div className="h-3 bg-gray-200 rounded"></div>
            <div className="h-3 bg-gray-200 rounded w-5/6"></div>
            <div className="h-3 bg-gray-200 rounded w-4/6"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!weather) {
    return (
      <div className="card">
        <div className="text-center text-gray-500">
          <div className="text-4xl mb-2">🌤️</div>
          <p>No weather data available</p>
        </div>
      </div>
    );
  }

  const getWeatherIcon = (condition) => {
    const conditionLower = condition?.toLowerCase() || '';
    if (conditionLower.includes('rain') || conditionLower.includes('storm')) {
      return '🌧️';
    } else if (conditionLower.includes('cloud')) {
      return '☁️';
    } else if (conditionLower.includes('clear') || conditionLower.includes('sunny')) {
      return '☀️';
    } else if (conditionLower.includes('snow')) {
      return '❄️';
    } else {
      return '🌤️';
    }
  };

  const getTemperatureColor = (temp) => {
    if (temp > 35) return 'text-red-600';
    if (temp > 30) return 'text-orange-600';
    if (temp > 25) return 'text-yellow-600';
    if (temp > 15) return 'text-green-600';
    return 'text-blue-600';
  };

  const getHumidityColor = (humidity) => {
    if (humidity > 80) return 'text-blue-600';
    if (humidity > 60) return 'text-green-600';
    if (humidity > 40) return 'text-yellow-600';
    return 'text-orange-600';
  };

  const getRainfallColor = (rainfall) => {
    if (rainfall > 20) return 'text-blue-600';
    if (rainfall > 10) return 'text-green-600';
    if (rainfall > 5) return 'text-yellow-600';
    return 'text-gray-600';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Current Weather</h3>
        <div className="text-2xl">
          {getWeatherIcon(weather.weatherCondition)}
        </div>
      </div>
      
      <div className="space-y-4">
        {/* Temperature */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🌡️</span>
            <span className="text-sm text-gray-600">Temperature</span>
          </div>
          <span className={`text-xl font-bold ${getTemperatureColor(weather.temperature)}`}>
            {Math.round(weather.temperature)}°C
          </span>
        </div>
        
        {/* Humidity */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">💧</span>
            <span className="text-sm text-gray-600">Humidity</span>
          </div>
          <span className={`text-lg font-semibold ${getHumidityColor(weather.humidity)}`}>
            {Math.round(weather.humidity)}%
          </span>
        </div>
        
        {/* Rainfall */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🌧️</span>
            <span className="text-sm text-gray-600">Rainfall (24h)</span>
          </div>
          <span className={`text-lg font-semibold ${getRainfallColor(weather.rainfall)}`}>
            {weather.rainfall.toFixed(1)}mm
          </span>
        </div>
        
        {/* Wind Speed */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">💨</span>
            <span className="text-sm text-gray-600">Wind Speed</span>
          </div>
          <span className="text-lg font-semibold text-gray-700">
            {Math.round(weather.windSpeed)} km/h
          </span>
        </div>
        
        {/* Pressure */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">📊</span>
            <span className="text-sm text-gray-600">Pressure</span>
          </div>
          <span className="text-lg font-semibold text-gray-700">
            {Math.round(weather.pressure)} hPa
          </span>
        </div>
      </div>
      
      {/* Weather Condition */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="text-center">
          <p className="text-sm text-gray-600 mb-1">Condition</p>
          <p className="font-medium text-gray-900 capitalize">
            {weather.weatherCondition}
          </p>
        </div>
      </div>
      
      {/* Timestamp */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          Last updated: {formatDate(weather.timestamp)}
        </p>
        {weather.region && (
          <p className="text-xs text-gray-500 text-center mt-1">
            Region: {weather.region}
          </p>
        )}
      </div>
    </div>
  );
};

export default WeatherCard;
