# 🏥 Rural Health Guardian – Disease Outbreak Early Warning System

A comprehensive full-stack application designed to detect and predict waterborne and vector-borne disease outbreaks in rural regions using epidemiological, meteorological, mobility, and health facility data.

## 🎯 Project Overview

Rural Health Guardian is an AI-powered early warning system that combines real-time weather monitoring, health data analysis, and machine learning predictions to help rural communities prepare for and prevent disease outbreaks before they occur.

### Key Features

- 🌡️ **Real-time Weather Monitoring** - OpenWeatherMap API integration
- 🧠 **AI-Powered Predictions** - Machine learning models for outbreak prediction
- 📊 **Interactive Dashboard** - Real-time monitoring and visualization
- 🗺️ **Regional Risk Mapping** - Geographic visualization of risk zones
- 📈 **Comprehensive Reporting** - Data analytics and trend analysis
- 🔗 **Power BI Integration** - CSV export for advanced business intelligence
- 🚨 **Early Warning Alerts** - Instant notifications for high-risk conditions

## 🏗️ System Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React.js      │    │   Node.js +     │    │   Flask +       │
│   Frontend      │◄──►│   Express       │◄──►│   Python ML     │
│   (Port 3000)   │    │   Backend       │    │   Model         │
│                 │    │   (Port 5000)   │    │   (Port 5001)   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         │                       ▼                       │
         │              ┌─────────────────┐              │
         │              │     MongoDB     │              │
         │              │    Database     │              │
         └──────────────►│                 │◄─────────────┘
                        └─────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- Python (v3.8 or higher)
- MongoDB (v4.4 or higher)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd rural-health-guardian
   ```

2. **Set up the Backend**
   ```bash
   cd backend
   npm install
   cp config.env.example .env
   # Edit .env with your MongoDB URI and API keys
   npm start
   ```

3. **Set up the ML Model**
   ```bash
   cd ../ml
   pip install -r requirements.txt
   python predictor.py
   ```

4. **Set up the Frontend**
   ```bash
   cd ../frontend
   npm install
   npm start
   ```

5. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api
   - ML Model: http://localhost:5001

## 📁 Project Structure

```
rural-health-guardian/
├── backend/                 # Node.js + Express API
│   ├── models/             # MongoDB schemas
│   │   ├── WeatherData.js
│   │   ├── HealthData.js
│   │   └── Prediction.js
│   ├── routes/             # API endpoints
│   │   ├── weather.js
│   │   ├── healthdata.js
│   │   ├── predict.js
│   │   └── export.js
│   ├── server.js           # Main server file
│   └── package.json
├── ml/                     # Python ML model
│   ├── predictor.py        # Flask ML API
│   └── requirements.txt
├── frontend/               # React.js frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── AlertCard.js
│   │   │   ├── WeatherCard.js
│   │   │   ├── DataChart.js
│   │   │   ├── MapView.js
│   │   │   └── Navbar.js
│   │   ├── pages/          # Page components
│   │   │   ├── Home.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Reports.js
│   │   │   └── About.js
│   │   ├── services/       # API services
│   │   │   └── api.js
│   │   ├── App.js          # Main app component
│   │   └── index.js        # Entry point
│   └── package.json
└── README.md
```

## 🔧 Configuration

### Backend Configuration

Create a `.env` file in the `backend` directory:

```env
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/rural-health-guardian

# API Keys
OPENWEATHER_API_KEY=your_openweather_api_key_here

# Server Configuration
PORT=5000
NODE_ENV=development

# ML Model Configuration
ML_MODEL_URL=http://localhost:5001

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

### Frontend Configuration

Create a `.env` file in the `frontend` directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 📊 API Endpoints

### Weather API
- `GET /api/weather` - Get weather data
- `POST /api/weather` - Store weather data
- `GET /api/weather/fetch` - Fetch from OpenWeatherMap
- `GET /api/weather/stats` - Get weather statistics

### Health Data API
- `GET /api/healthdata` - Get health data
- `POST /api/healthdata` - Store health data
- `GET /api/healthdata/stats` - Get health statistics
- `GET /api/healthdata/trends` - Get health trends

### Prediction API
- `GET /api/predict` - Get predictions
- `POST /api/predict` - Generate prediction
- `GET /api/predict/alerts` - Get active alerts

### Export API
- `GET /api/export/weather` - Export weather data (CSV)
- `GET /api/export/health` - Export health data (CSV)
- `GET /api/export/predictions` - Export predictions (CSV)
- `GET /api/export/combined` - Export combined data for Power BI

## 🤖 Machine Learning Model

The ML model uses a RandomForest classifier trained on mock data that simulates real-world patterns:

### Features Used
- Weather data (temperature, humidity, rainfall)
- Population density and mobility patterns
- Health facility availability
- Recent disease case counts and trends

### Risk Levels
- **Low Risk** - Continue routine monitoring
- **Medium Risk** - Enhanced monitoring recommended
- **High Risk** - Immediate action required

## 📈 Power BI Integration

The system provides CSV export functionality for Power BI integration:

1. **Export Data** - Use the export endpoints to download CSV files
2. **Power BI Setup** - Import CSV files into Power BI
3. **Visualization** - Create dashboards with:
   - Disease cases per region
   - Correlation between rainfall and disease spread
   - Time-based prediction accuracy charts
   - Risk level distribution maps

## 🎨 Frontend Components

### Pages
- **Home** - Landing page with overview and quick stats
- **Dashboard** - Real-time monitoring and alerts
- **Reports** - Data analytics and export functionality
- **About** - Project information and documentation

### Components
- **AlertCard** - Displays risk level and recommendations
- **WeatherCard** - Shows current weather conditions
- **DataChart** - Interactive charts and visualizations
- **MapView** - Regional risk mapping

## 🚨 Alert System

The system provides real-time alerts when:
- Outbreak probability exceeds 70%
- High-risk weather conditions are detected
- Disease case counts spike significantly
- Multiple risk factors align

## 🛠️ Development

### Running in Development Mode

1. **Start MongoDB** (if not running as a service)
   ```bash
   mongod
   ```

2. **Start Backend**
   ```bash
   cd backend
   npm run dev
   ```

3. **Start ML Model**
   ```bash
   cd ml
   python predictor.py
   ```

4. **Start Frontend**
   ```bash
   cd frontend
   npm start
   ```

### Building for Production

1. **Build Frontend**
   ```bash
   cd frontend
   npm run build
   ```

2. **Start Production Backend**
   ```bash
   cd backend
   NODE_ENV=production npm start
   ```

## 🧪 Testing

The application includes mock data generators for testing and demonstration purposes. When API keys are not configured or services are unavailable, the system automatically falls back to mock data.

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For technical support or questions about implementation, please contact your local health department or create an issue in the repository.

## 🔮 Future Enhancements

- [ ] Real-time data streaming
- [ ] Mobile application
- [ ] SMS/Email alert notifications
- [ ] Integration with more weather APIs
- [ ] Advanced ML models (LSTM, CNN)
- [ ] Multi-language support
- [ ] Offline mode capabilities

---

**Built with ❤️ for rural community health protection**
