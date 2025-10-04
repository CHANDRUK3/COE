import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            About Rural Health Guardian
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive disease outbreak early warning system designed specifically 
            for rural communities to protect public health through AI-powered predictions.
          </p>
        </div>

        {/* Mission Section */}
        <div className="card mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Rural Health Guardian is dedicated to protecting rural communities from disease outbreaks 
            by providing early warning systems, real-time monitoring, and AI-powered predictions. 
            We believe that every community deserves access to advanced health monitoring technology, 
            regardless of their location or resources.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Our system combines meteorological data, health facility information, mobility patterns, 
            and disease case data to predict potential outbreaks before they occur, enabling 
            proactive prevention and rapid response.
          </p>
        </div>

        {/* Features Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="text-4xl mb-4">🌡️</div>
              <h3 className="text-xl font-semibold mb-3">Weather Monitoring</h3>
              <p className="text-gray-600">
                Real-time weather data collection and analysis to identify conditions 
                that may contribute to disease outbreaks.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="text-4xl mb-4">🧠</div>
              <h3 className="text-xl font-semibold mb-3">AI Predictions</h3>
              <p className="text-gray-600">
                Machine learning models analyze multiple data sources to predict 
                potential disease outbreaks before they occur.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-xl font-semibold mb-3">Real-time Alerts</h3>
              <p className="text-gray-600">
                Instant notifications and alerts when high-risk conditions are detected, 
                enabling rapid response.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="text-4xl mb-4">🗺️</div>
              <h3 className="text-xl font-semibold mb-3">Regional Mapping</h3>
              <p className="text-gray-600">
                Interactive maps showing risk levels across different regions 
                for better visualization and planning.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-semibold mb-3">Data Analytics</h3>
              <p className="text-gray-600">
                Comprehensive reporting and analytics to track trends, 
                patterns, and system performance.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="text-4xl mb-4">🔗</div>
              <h3 className="text-xl font-semibold mb-3">Power BI Integration</h3>
              <p className="text-gray-600">
                Seamless data export for Power BI dashboards and 
                advanced business intelligence reporting.
              </p>
            </div>
          </div>
        </div>

        {/* Technology Stack */}
        <div className="card mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Technology Stack</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Frontend</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• React.js - User Interface</li>
                <li>• Tailwind CSS - Styling</li>
                <li>• Recharts - Data Visualization</li>
                <li>• Axios - API Communication</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Backend</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Node.js + Express - API Server</li>
                <li>• MongoDB - Database</li>
                <li>• Mongoose - ODM</li>
                <li>• OpenWeatherMap API - Weather Data</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Machine Learning</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Python + Flask - ML API</li>
                <li>• Scikit-learn - ML Models</li>
                <li>• RandomForest - Prediction Algorithm</li>
                <li>• Pandas + NumPy - Data Processing</li>
              </ul>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="card mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">How It Works</h2>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Data Collection</h3>
                <p className="text-gray-700">
                  The system continuously collects weather data, health facility information, 
                  mobility patterns, and disease case reports from various sources.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Data Processing</h3>
                <p className="text-gray-700">
                  Raw data is processed, cleaned, and prepared for analysis using advanced 
                  data processing techniques and machine learning algorithms.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Analysis</h3>
                <p className="text-gray-700">
                  Machine learning models analyze the processed data to identify patterns, 
                  correlations, and potential risk factors for disease outbreaks.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                4
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Risk Assessment</h3>
                <p className="text-gray-700">
                  The system generates risk assessments and predictions, categorizing regions 
                  as Low, Medium, or High risk for disease outbreaks.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                5
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Alert & Response</h3>
                <p className="text-gray-700">
                  When high-risk conditions are detected, the system immediately sends alerts 
                  and provides recommendations for preventive actions.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="card mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Benefits for Rural Communities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Early Warning</h3>
              <p className="text-gray-700 mb-4">
                Get advance notice of potential disease outbreaks, allowing time to prepare 
                prevention measures and mobilize resources.
              </p>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Resource Optimization</h3>
              <p className="text-gray-700 mb-4">
                Better allocation of limited health resources by focusing on high-risk areas 
                and times when outbreaks are most likely.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Data-Driven Decisions</h3>
              <p className="text-gray-700 mb-4">
                Make informed decisions based on comprehensive data analysis rather than 
                relying solely on reactive measures.
              </p>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Community Protection</h3>
              <p className="text-gray-700 mb-4">
                Protect vulnerable populations by implementing targeted prevention strategies 
                before outbreaks occur.
              </p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="card text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Get Started</h2>
          <p className="text-gray-700 mb-6">
            Ready to protect your community with advanced disease outbreak monitoring? 
            Contact us to learn more about implementing Rural Health Guardian in your region.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/dashboard"
              className="btn-primary"
            >
              View Live Dashboard
            </a>
            <a
              href="/reports"
              className="btn-secondary"
            >
              Explore Reports
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
