import React, { useState, useEffect } from 'react';

const MapView = ({ 
  data = [], 
  selectedRegion = null, 
  onRegionSelect = null,
  height = 400 
}) => {
  const [regions, setRegions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock regions data for demo purposes
  const mockRegions = [
    { id: 'region-a', name: 'Rural Region A', lat: 20.5, lng: 70.5, riskLevel: 'High', cases: 15 },
    { id: 'region-b', name: 'Rural Region B', lat: 21.0, lng: 71.0, riskLevel: 'Medium', cases: 8 },
    { id: 'region-c', name: 'Rural Region C', lat: 20.0, lng: 71.5, riskLevel: 'Low', cases: 3 },
    { id: 'region-d', name: 'Rural Region D', lat: 21.5, lng: 70.0, riskLevel: 'Medium', cases: 12 },
    { id: 'region-e', name: 'Rural Region E', lat: 20.2, lng: 70.8, riskLevel: 'High', cases: 20 },
  ];

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setRegions(mockRegions);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'High':
      case 'Critical':
        return 'bg-red-500';
      case 'Medium':
        return 'bg-yellow-500';
      case 'Low':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getRiskSize = (riskLevel) => {
    switch (riskLevel) {
      case 'High':
      case 'Critical':
        return 'w-6 h-6';
      case 'Medium':
        return 'w-5 h-5';
      case 'Low':
        return 'w-4 h-4';
      default:
        return 'w-4 h-4';
    }
  };

  if (loading) {
    return (
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Regional Risk Map</h3>
        <div className="flex items-center justify-center" style={{ height }}>
          <div className="text-center">
            <div className="spinner mx-auto mb-4"></div>
            <p className="text-gray-600">Loading map data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Regional Risk Map</h3>
        <div className="text-sm text-gray-600">
          {regions.length} regions monitored
        </div>
      </div>

      {/* Map Container */}
      <div 
        className="relative bg-gray-100 rounded-lg overflow-hidden border-2 border-gray-200"
        style={{ height }}
      >
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%" className="absolute inset-0">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#9ca3af" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Region Markers */}
        {regions.map((region) => (
          <div
            key={region.id}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-200 hover:scale-110 ${
              selectedRegion === region.id ? 'z-20' : 'z-10'
            }`}
            style={{
              left: `${((region.lng - 70) / 1.5) * 100}%`,
              top: `${((region.lat - 20) / 1.5) * 100}%`,
            }}
            onClick={() => onRegionSelect && onRegionSelect(region)}
          >
            <div
              className={`${getRiskColor(region.riskLevel)} ${getRiskSize(region.riskLevel)} rounded-full shadow-lg border-2 border-white flex items-center justify-center text-white text-xs font-bold ${
                selectedRegion === region.id ? 'ring-4 ring-blue-300' : ''
              }`}
            >
              {region.cases}
            </div>
            <div className="absolute top-8 left-1/2 transform -translate-x-1/2 bg-white rounded px-2 py-1 shadow-lg text-xs whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity duration-200">
              {region.name}
            </div>
          </div>
        ))}

        {/* Map Legend */}
        <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3">
          <h4 className="text-sm font-semibold text-gray-900 mb-2">Risk Levels</h4>
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-xs text-gray-700">High Risk</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span className="text-xs text-gray-700">Medium Risk</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-xs text-gray-700">Low Risk</span>
            </div>
          </div>
        </div>

        {/* Map Info */}
        <div className="absolute top-4 right-4 bg-white bg-opacity-90 rounded-lg p-3">
          <div className="text-sm text-gray-700">
            <div className="font-semibold mb-1">Map Info</div>
            <div className="text-xs space-y-1">
              <div>• Numbers show case counts</div>
              <div>• Click markers for details</div>
              <div>• Colors indicate risk levels</div>
            </div>
          </div>
        </div>
      </div>

      {/* Region Details */}
      {selectedRegion && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          {(() => {
            const region = regions.find(r => r.id === selectedRegion);
            return region ? (
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">{region.name}</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Risk Level:</span>
                    <span className={`ml-2 px-2 py-1 rounded text-xs font-semibold ${
                      region.riskLevel === 'High' ? 'bg-red-100 text-red-800' :
                      region.riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {region.riskLevel}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Cases:</span>
                    <span className="ml-2 font-semibold">{region.cases}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Coordinates:</span>
                    <span className="ml-2 font-mono text-xs">{region.lat}, {region.lng}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Status:</span>
                    <span className="ml-2 text-green-600">Active</span>
                  </div>
                </div>
              </div>
            ) : null;
          })()}
        </div>
      )}

      {/* Summary Stats */}
      <div className="mt-4 grid grid-cols-3 gap-4 text-center">
        <div className="bg-red-50 rounded-lg p-3">
          <div className="text-2xl font-bold text-red-600">
            {regions.filter(r => r.riskLevel === 'High').length}
          </div>
          <div className="text-xs text-red-700">High Risk</div>
        </div>
        <div className="bg-yellow-50 rounded-lg p-3">
          <div className="text-2xl font-bold text-yellow-600">
            {regions.filter(r => r.riskLevel === 'Medium').length}
          </div>
          <div className="text-xs text-yellow-700">Medium Risk</div>
        </div>
        <div className="bg-green-50 rounded-lg p-3">
          <div className="text-2xl font-bold text-green-600">
            {regions.filter(r => r.riskLevel === 'Low').length}
          </div>
          <div className="text-xs text-green-700">Low Risk</div>
        </div>
      </div>
    </div>
  );
};

export default MapView;
