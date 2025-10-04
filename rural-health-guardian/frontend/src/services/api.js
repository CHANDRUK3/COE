import axios from 'axios';

// API base URL - adjust based on your backend configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('❌ API Response Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Weather API functions
export const weatherAPI = {
  // Get weather data
  getWeather: (params = {}) => api.get('/weather', { params }),
  
  // Get weather statistics
  getWeatherStats: (params = {}) => api.get('/weather/stats', { params }),
  
  // Fetch current weather from OpenWeatherMap
  fetchCurrentWeather: (params) => api.get('/weather/fetch', { params }),
  
  // Store weather data
  storeWeather: (data) => api.post('/weather', data),
};

// Health Data API functions
export const healthDataAPI = {
  // Get health data
  getHealthData: (params = {}) => api.get('/healthdata', { params }),
  
  // Get health statistics
  getHealthStats: (params = {}) => api.get('/healthdata/stats', { params }),
  
  // Get health trends
  getHealthTrends: (params = {}) => api.get('/healthdata/trends', { params }),
  
  // Store health data
  storeHealthData: (data) => api.post('/healthdata', data),
  
  // Update health data
  updateHealthData: (id, data) => api.put(`/healthdata/${id}`, data),
  
  // Delete health data
  deleteHealthData: (id) => api.delete(`/healthdata/${id}`),
};

// Prediction API functions
export const predictionAPI = {
  // Get predictions
  getPredictions: (params = {}) => api.get('/predict', { params }),
  
  // Get active alerts
  getAlerts: () => api.get('/predict/alerts'),
  
  // Generate prediction
  generatePrediction: (data) => api.post('/predict', data),
};

// Export API functions
export const exportAPI = {
  // Export weather data
  exportWeather: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return `${API_BASE_URL}/export/weather${queryString ? `?${queryString}` : ''}`;
  },
  
  // Export health data
  exportHealth: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return `${API_BASE_URL}/export/health${queryString ? `?${queryString}` : ''}`;
  },
  
  // Export predictions
  exportPredictions: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return `${API_BASE_URL}/export/predictions${queryString ? `?${queryString}` : ''}`;
  },
  
  // Export combined data for Power BI
  exportCombined: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return `${API_BASE_URL}/export/combined${queryString ? `?${queryString}` : ''}`;
  },
};

// Health check
export const healthCheck = () => api.get('/health');

// Mock data generators for demo purposes
export const mockData = {
  // Generate mock weather data
  generateWeatherData: (region = 'Rural Region A') => ({
    region,
    temperature: Math.round(Math.random() * 20 + 15), // 15-35°C
    humidity: Math.round(Math.random() * 40 + 40),    // 40-80%
    rainfall: Math.round(Math.random() * 50),         // 0-50mm
    windSpeed: Math.round(Math.random() * 20 + 5),    // 5-25 km/h
    pressure: Math.round(Math.random() * 200 + 1000), // 1000-1200 hPa
    weatherCondition: ['Clear', 'Cloudy', 'Rainy', 'Stormy'][Math.floor(Math.random() * 4)],
    timestamp: new Date().toISOString(),
    coordinates: {
      lat: 20.0 + Math.random() * 10,
      lng: 70.0 + Math.random() * 10
    }
  }),
  
  // Generate mock health data
  generateHealthData: (region = 'Rural Region A') => ({
    region,
    diseaseType: ['waterborne', 'vector-borne', 'respiratory'][Math.floor(Math.random() * 3)],
    caseCount: Math.floor(Math.random() * 10),
    severity: ['mild', 'moderate', 'severe', 'critical'][Math.floor(Math.random() * 4)],
    ageGroup: ['0-5', '6-17', '18-45', '46-65', '65+'][Math.floor(Math.random() * 5)],
    gender: ['male', 'female', 'other'][Math.floor(Math.random() * 3)],
    symptoms: ['fever', 'cough', 'headache', 'nausea'][Math.floor(Math.random() * 4)],
    treatmentStatus: ['untreated', 'under-treatment', 'recovered', 'deceased'][Math.floor(Math.random() * 4)],
    reportedBy: 'Health Worker ' + Math.floor(Math.random() * 10 + 1),
    timestamp: new Date().toISOString(),
    coordinates: {
      lat: 20.0 + Math.random() * 10,
      lng: 70.0 + Math.random() * 10
    }
  }),
  
  // Generate mock prediction data
  generatePredictionData: (region = 'Rural Region A') => {
    const riskLevels = ['Low', 'Medium', 'High'];
    const risk = riskLevels[Math.floor(Math.random() * riskLevels.length)];
    const probability = Math.random() * 0.8 + 0.2; // 0.2-1.0
    
    return {
      region,
      riskLevel: risk,
      probability,
      diseaseType: ['waterborne', 'vector-borne', 'respiratory'][Math.floor(Math.random() * 3)],
      confidence: Math.random() * 0.4 + 0.6, // 0.6-1.0
      alertTriggered: probability > 0.7,
      recommendations: [
        'Continue routine monitoring',
        'Maintain current prevention protocols',
        'Stay alert for any changes in conditions'
      ],
      contributingFactors: {
        weather: {
          temperature: Math.round(Math.random() * 20 + 15),
          humidity: Math.round(Math.random() * 40 + 40),
          rainfall: Math.round(Math.random() * 50)
        },
        mobility: {
          populationDensity: Math.round(Math.random() * 500 + 50),
          travelFrequency: Math.round(Math.random() * 10 + 1)
        },
        healthFacilities: {
          facilityCount: Math.floor(Math.random() * 5 + 1),
          bedAvailability: Math.round(Math.random() * 100)
        }
      },
      predictionDate: new Date().toISOString(),
      validUntil: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
    };
  }
};

export default api;
