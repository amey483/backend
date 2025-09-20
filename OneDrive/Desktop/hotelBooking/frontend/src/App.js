// src/App.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './routes.js';
import Header from './Component/Header.js';

function App() {
  const [refreshKey, setRefreshKey] = useState(0); // Key to force refresh routes

  useEffect(() => {
    // Listen for logout events to refresh routes
    const handleLogout = () => {
      setRefreshKey(prev => prev + 1);
    };

    window.addEventListener('userLoggedOut', handleLogout);

    return () => {
      window.removeEventListener('userLoggedOut', handleLogout);
    };
  }, []);

  return (
    <Router>
      <Header />
      <AppRoutes key={refreshKey} />
    </Router>
  );
}

export default App;