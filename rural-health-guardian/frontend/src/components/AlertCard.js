import React from 'react';

const AlertCard = ({ alert, onViewDetails }) => {
  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'High':
      case 'Critical':
        return 'risk-high';
      case 'Medium':
        return 'risk-medium';
      case 'Low':
        return 'risk-low';
      default:
        return 'risk-medium';
    }
  };

  const getRiskIcon = (riskLevel) => {
    switch (riskLevel) {
      case 'High':
      case 'Critical':
        return '🚨';
      case 'Medium':
        return '⚠️';
      case 'Low':
        return '✅';
      default:
        return '🔔';
    }
  };

  const getRiskDescription = (riskLevel) => {
    switch (riskLevel) {
      case 'High':
      case 'Critical':
        return 'Immediate action required';
      case 'Medium':
        return 'Enhanced monitoring recommended';
      case 'Low':
        return 'Continue routine monitoring';
      default:
        return 'Monitor closely';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={`card ${getRiskColor(alert.riskLevel)} text-white`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          <div className="text-3xl animate-pulse-slow">
            {getRiskIcon(alert.riskLevel)}
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold mb-1">
              {alert.region} - {alert.diseaseType}
            </h3>
            <p className="text-sm opacity-90 mb-2">
              {getRiskDescription(alert.riskLevel)}
            </p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="opacity-75">Risk Level:</span>
                <span className="ml-1 font-semibold">{alert.riskLevel}</span>
              </div>
              <div>
                <span className="opacity-75">Probability:</span>
                <span className="ml-1 font-semibold">
                  {Math.round(alert.probability * 100)}%
                </span>
              </div>
              <div>
                <span className="opacity-75">Confidence:</span>
                <span className="ml-1 font-semibold">
                  {Math.round((alert.confidence || 0.8) * 100)}%
                </span>
              </div>
              <div>
                <span className="opacity-75">Updated:</span>
                <span className="ml-1 font-semibold">
                  {formatDate(alert.predictionDate || alert.timestamp)}
                </span>
              </div>
            </div>
          </div>
        </div>
        
        {onViewDetails && (
          <button
            onClick={() => onViewDetails(alert)}
            className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white font-medium py-1 px-3 rounded-md transition-colors duration-200 text-sm"
          >
            View Details
          </button>
        )}
      </div>
      
      {/* Recommendations */}
      {alert.recommendations && alert.recommendations.length > 0 && (
        <div className="mt-4 pt-4 border-t border-white border-opacity-20">
          <h4 className="text-sm font-semibold mb-2">Recommendations:</h4>
          <ul className="text-sm space-y-1">
            {alert.recommendations.slice(0, 3).map((rec, index) => (
              <li key={index} className="opacity-90">
                • {rec}
              </li>
            ))}
            {alert.recommendations.length > 3 && (
              <li className="opacity-75 italic">
                +{alert.recommendations.length - 3} more recommendations
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default AlertCard;
