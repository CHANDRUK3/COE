import React, { useState } from 'react';

const AlertBanner = ({ alerts }) => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible || !alerts || alerts.length === 0) {
    return null;
  }

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'High':
      case 'Critical':
        return 'bg-red-600';
      case 'Medium':
        return 'bg-yellow-600';
      default:
        return 'bg-orange-600';
    }
  };

  const getRiskIcon = (riskLevel) => {
    switch (riskLevel) {
      case 'High':
      case 'Critical':
        return '🚨';
      case 'Medium':
        return '⚠️';
      default:
        return '🔔';
    }
  };

  return (
    <div className={`${getRiskColor(alerts[0].riskLevel)} alert-banner`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-2xl animate-bounce-slow">
              {getRiskIcon(alerts[0].riskLevel)}
            </span>
            <div>
              <h3 className="text-lg font-bold">
                Potential Outbreak Risk Detected in {alerts[0].region}
              </h3>
              <p className="text-sm opacity-90">
                Risk Level: {alerts[0].riskLevel} | 
                Probability: {Math.round(alerts[0].probability * 100)}% | 
                Disease Type: {alerts[0].diseaseType}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <a
              href="/dashboard"
              className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white font-medium py-1 px-3 rounded-md transition-colors duration-200"
            >
              View Dashboard
            </a>
            <button
              onClick={() => setIsVisible(false)}
              className="text-white hover:text-gray-200 transition-colors duration-200"
              aria-label="Close alert"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertBanner;
