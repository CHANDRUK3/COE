import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import AlertBanner from './components/AlertBanner';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Reports from './pages/Reports';
import About from './pages/About';
import { predictionAPI } from './services/api';

function App() {
  const [alerts, setAlerts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch active alerts on app load
  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const response = await predictionAPI.getAlerts();
        setAlerts(response.data.data || []);
      } catch (error) {
        console.error('Failed to fetch alerts:', error);
        // Use mock data if API fails
        setAlerts([
          {
            region: 'Rural Region A',
            riskLevel: 'High',
            probability: 0.85,
            diseaseType: 'waterborne',
            alertTriggered: true,
            predictionDate: new Date().toISOString()
          }
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAlerts();
    
    // Refresh alerts every 5 minutes
    const interval = setInterval(fetchAlerts, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  // Filter active alerts (probability > 0.7)
  const activeAlerts = alerts.filter(alert => 
    alert.alertTriggered && alert.probability > 0.7
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="spinner mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Rural Health Guardian...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Alert Banner for high-risk situations */}
        {activeAlerts.length > 0 && (
          <AlertBanner alerts={activeAlerts} />
        )}
        
        {/* Navigation */}
        <Navbar />
        
        {/* Main Content */}
        <main className="pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        
        {/* Footer */}
        <footer className="bg-gray-800 text-white py-8 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">Rural Health Guardian</h3>
                <p className="text-gray-300 text-sm">
                  Disease Outbreak Early Warning System for rural regions.
                  Protecting communities through AI-powered predictions.
                </p>
              </div>
              <div>
                <h4 className="text-md font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="/dashboard" className="text-gray-300 hover:text-white">Dashboard</a></li>
                  <li><a href="/reports" className="text-gray-300 hover:text-white">Reports</a></li>
                  <li><a href="/about" className="text-gray-300 hover:text-white">About</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-md font-semibold mb-4">Contact</h4>
                <p className="text-gray-300 text-sm">
                  For technical support or emergency alerts,<br />
                  contact your local health department.
                </p>
              </div>
            </div>
            <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
              <p>&copy; 2024 Rural Health Guardian. Built for community health protection.</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
