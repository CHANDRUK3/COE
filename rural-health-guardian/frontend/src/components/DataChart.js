import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const DataChart = ({ 
  data, 
  type = 'line', 
  title, 
  dataKey = 'value', 
  xAxisKey = 'date',
  color = '#3b82f6',
  height = 300,
  showGrid = true,
  showTooltip = true
}) => {
  if (!data || data.length === 0) {
    return (
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
        <div className="flex items-center justify-center h-64 text-gray-500">
          <div className="text-center">
            <div className="text-4xl mb-2">📊</div>
            <p>No data available</p>
          </div>
        </div>
      </div>
    );
  }

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

  const renderChart = () => {
    switch (type) {
      case 'bar':
        return (
          <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            {showGrid && <CartesianGrid strokeDasharray="3 3" />}
            <XAxis 
              dataKey={xAxisKey} 
              tick={{ fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={60}
            />
            <YAxis tick={{ fontSize: 12 }} />
            {showTooltip && <Tooltip />}
            <Bar dataKey={dataKey} fill={color} radius={[4, 4, 0, 0]} />
          </BarChart>
        );
      
      case 'pie':
        return (
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey={dataKey}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            {showTooltip && <Tooltip />}
          </PieChart>
        );
      
      case 'line':
      default:
        return (
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            {showGrid && <CartesianGrid strokeDasharray="3 3" />}
            <XAxis 
              dataKey={xAxisKey} 
              tick={{ fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={60}
            />
            <YAxis tick={{ fontSize: 12 }} />
            {showTooltip && <Tooltip />}
            <Line 
              type="monotone" 
              dataKey={dataKey} 
              stroke={color} 
              strokeWidth={2}
              dot={{ fill: color, strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: color, strokeWidth: 2 }}
            />
          </LineChart>
        );
    }
  };

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div style={{ width: '100%', height: height }}>
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// Specialized chart components for common use cases
export const DiseaseTrendChart = ({ data, title = "Disease Cases Trend" }) => (
  <DataChart
    data={data}
    type="line"
    title={title}
    dataKey="totalCases"
    xAxisKey="date"
    color="#ef4444"
    height={300}
  />
);

export const WeatherTrendChart = ({ data, title = "Weather Conditions" }) => (
  <DataChart
    data={data}
    type="line"
    title={title}
    dataKey="temperature"
    xAxisKey="date"
    color="#3b82f6"
    height={300}
  />
);

export const RiskDistributionChart = ({ data, title = "Risk Level Distribution" }) => (
  <DataChart
    data={data}
    type="pie"
    title={title}
    dataKey="count"
    xAxisKey="riskLevel"
    height={300}
  />
);

export const CasesByRegionChart = ({ data, title = "Cases by Region" }) => (
  <DataChart
    data={data}
    type="bar"
    title={title}
    dataKey="totalCases"
    xAxisKey="region"
    color="#10b981"
    height={300}
  />
);

export default DataChart;
