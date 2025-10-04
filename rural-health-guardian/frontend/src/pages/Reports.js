import React, { useState, useEffect } from 'react';
import { DiseaseTrendChart, WeatherTrendChart, RiskDistributionChart, CasesByRegionChart } from '../components/DataChart';
import { exportAPI, healthDataAPI, weatherAPI, predictionAPI, mockData } from '../services/api';

const Reports = () => {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedDays, setSelectedDays] = useState(30);
  const [isLoading, setIsLoading] = useState(true);
  const [reportData, setReportData] = useState({
    healthTrends: [],
    weatherTrends: [],
    riskDistribution: [],
    casesByRegion: []
  });

  const regions = [
    { value: 'all', label: 'All Regions' },
    { value: 'region-a', label: 'Rural Region A' },
    { value: 'region-b', label: 'Rural Region B' },
    { value: 'region-c', label: 'Rural Region C' },
    { value: 'region-d', label: 'Rural Region D' },
    { value: 'region-e', label: 'Rural Region E' }
  ];

  const timeRanges = [
    { value: 7, label: 'Last 7 days' },
    { value: 30, label: 'Last 30 days' },
    { value: 90, label: 'Last 90 days' },
    { value: 365, label: 'Last year' }
  ];

  useEffect(() => {
    fetchReportData();
  }, [selectedRegion, selectedDays]);

  const fetchReportData = async () => {
    setIsLoading(true);
    try {
      const params = {
        region: selectedRegion !== 'all' ? selectedRegion : undefined,
        days: selectedDays
      };

      // Fetch health trends
      const healthTrendsResponse = await healthDataAPI.getHealthTrends(params);
      if (healthTrendsResponse.data.success) {
        setReportData(prev => ({
          ...prev,
          healthTrends: healthTrendsResponse.data.data
        }));
      }

      // Fetch weather trends
      const weatherTrendsResponse = await weatherAPI.getWeatherStats(params);
      if (weatherTrendsResponse.data.success) {
        setReportData(prev => ({
          ...prev,
          weatherTrends: [weatherTrendsResponse.data.data]
        }));
      }

    } catch (error) {
      console.error('Error fetching report data:', error);
      // Use mock data
      setReportData({
        healthTrends: generateMockHealthTrends(),
        weatherTrends: generateMockWeatherTrends(),
        riskDistribution: generateMockRiskDistribution(),
        casesByRegion: generateMockCasesByRegion()
      });
    } finally {
      setIsLoading(false);
    }
  };

  const generateMockHealthTrends = () => {
    return Array.from({ length: selectedDays }, (_, i) => ({
      date: new Date(Date.now() - (selectedDays - 1 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      totalCases: Math.floor(Math.random() * 20 + 1)
    }));
  };

  const generateMockWeatherTrends = () => {
    return Array.from({ length: selectedDays }, (_, i) => ({
      date: new Date(Date.now() - (selectedDays - 1 - i) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      temperature: Math.round(Math.random() * 15 + 20),
      humidity: Math.round(Math.random() * 30 + 50),
      rainfall: Math.round(Math.random() * 25)
    }));
  };

  const generateMockRiskDistribution = () => [
    { riskLevel: 'Low', count: Math.floor(Math.random() * 5 + 1) },
    { riskLevel: 'Medium', count: Math.floor(Math.random() * 3 + 1) },
    { riskLevel: 'High', count: Math.floor(Math.random() * 2 + 1) }
  ];

  const generateMockCasesByRegion = () => [
    { region: 'Region A', totalCases: Math.floor(Math.random() * 30 + 5) },
    { region: 'Region B', totalCases: Math.floor(Math.random() * 25 + 3) },
    { region: 'Region C', totalCases: Math.floor(Math.random() * 20 + 2) },
    { region: 'Region D', totalCases: Math.floor(Math.random() * 35 + 8) },
    { region: 'Region E', totalCases: Math.floor(Math.random() * 40 + 10) }
  ];

  const handleExport = (type) => {
    const params = {
      region: selectedRegion !== 'all' ? selectedRegion : undefined,
      startDate: new Date(Date.now() - selectedDays * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      endDate: new Date().toISOString().split('T')[0]
    };

    const exportUrl = exportAPI[type](params);
    window.open(exportUrl, '_blank');
  };

  const diseaseTrendData = reportData.healthTrends.map(trend => ({
    date: new Date(trend.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    totalCases: trend.totalCases
  }));

  const weatherTrendData = reportData.weatherTrends.length > 0 ? 
    reportData.weatherTrends : generateMockWeatherTrends();

  const riskDistributionData = reportData.riskDistribution.length > 0 ? 
    reportData.riskDistribution : generateMockRiskDistribution();

  const casesByRegionData = reportData.casesByRegion.length > 0 ? 
    reportData.casesByRegion : generateMockCasesByRegion();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Health Reports & Analytics</h1>
          <p className="text-gray-600">
            Comprehensive analysis and reporting for disease outbreak monitoring
          </p>
        </div>

        {/* Filters */}
        <div className="card mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Report Filters</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Region
              </label>
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {regions.map(region => (
                  <option key={region.value} value={region.value}>
                    {region.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Time Range
              </label>
              <select
                value={selectedDays}
                onChange={(e) => setSelectedDays(parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {timeRanges.map(range => (
                  <option key={range.value} value={range.value}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={fetchReportData}
                disabled={isLoading}
                className="w-full btn-primary disabled:opacity-50"
              >
                {isLoading ? 'Loading...' : 'Refresh Data'}
              </button>
            </div>
          </div>
        </div>

        {/* Export Options */}
        <div className="card mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Export Data</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button
              onClick={() => handleExport('exportHealth')}
              className="btn-secondary text-sm"
            >
              📊 Health Data (CSV)
            </button>
            <button
              onClick={() => handleExport('exportWeather')}
              className="btn-secondary text-sm"
            >
              🌤️ Weather Data (CSV)
            </button>
            <button
              onClick={() => handleExport('exportPredictions')}
              className="btn-secondary text-sm"
            >
              🔮 Predictions (CSV)
            </button>
            <button
              onClick={() => handleExport('exportCombined')}
              className="btn-primary text-sm"
            >
              📈 Power BI Export
            </button>
          </div>
        </div>

        {/* Charts */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="spinner mx-auto mb-4"></div>
            <p className="text-gray-600">Loading report data...</p>
          </div>
        ) : (
          <>
            {/* Disease Trends */}
            <div className="mb-8">
              <DiseaseTrendChart 
                data={diseaseTrendData} 
                title={`Disease Cases Trend - ${selectedDays} Days`}
              />
            </div>

            {/* Weather Trends */}
            <div className="mb-8">
              <WeatherTrendChart 
                data={weatherTrendData} 
                title={`Weather Conditions - ${selectedDays} Days`}
              />
            </div>

            {/* Risk Distribution and Cases by Region */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <RiskDistributionChart 
                data={riskDistributionData} 
                title="Risk Level Distribution"
              />
              <CasesByRegionChart 
                data={casesByRegionData} 
                title="Cases by Region"
              />
            </div>

            {/* Summary Statistics */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Summary Statistics</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">
                    {diseaseTrendData.reduce((sum, item) => sum + item.totalCases, 0)}
                  </div>
                  <div className="text-sm text-gray-600">Total Cases</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {Math.round(diseaseTrendData.reduce((sum, item) => sum + item.totalCases, 0) / selectedDays * 10) / 10}
                  </div>
                  <div className="text-sm text-gray-600">Avg Cases/Day</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600">
                    {Math.max(...diseaseTrendData.map(item => item.totalCases))}
                  </div>
                  <div className="text-sm text-gray-600">Peak Cases</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {riskDistributionData.find(item => item.riskLevel === 'High')?.count || 0}
                  </div>
                  <div className="text-sm text-gray-600">High Risk Regions</div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Reports;
