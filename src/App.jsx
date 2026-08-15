import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';
import Reports from './pages/Reports';
import Appointments from './pages/Appointments';
import Doctors from './pages/Doctors';
import Placeholder from './pages/Placeholder';
import DashboardLayout from './layouts/DashboardLayout';
import CommandPalette from './components/CommandPalette';
import VoiceNavigation from './components/VoiceNavigation';

// Authentication Guard for Private Routes
const PrivateRoute = ({ children, activeTab, onTabChange, onOpenCommandPalette }) => {
  const { user } = useApp();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <DashboardLayout 
      activeTab={activeTab} 
      onTabChange={onTabChange}
      onOpenCommandPalette={onOpenCommandPalette}
    >
      {children}
    </DashboardLayout>
  );
};

// Route Controller to handle nav state syncs
const AppRoutes = () => {
  const { user } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [activeTab, setActiveTab] = useState('dashboard');
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  // Synchronise path route to activeTab state & page title
  useEffect(() => {
    const path = location.pathname.substring(1);
    if (path) {
      const formattedTitle = path.charAt(0).toUpperCase() + path.slice(1);
      document.title = `MediSphere | ${formattedTitle}`;
      
      const tabKeys = ['dashboard', 'settings', 'reports', 'appointments', 'doctors', 'prescriptions', 'insurance', 'payments', 'messages'];
      if (tabKeys.includes(path)) {
        setActiveTab(path);
      }
    } else {
      document.title = 'MediSphere - Healthcare Designed Around You';
    }
  }, [location]);

  // Sync keyboard shortcut Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    navigate(`/${tabId}`);
  };

  const handleNavigate = (page) => {
    navigate(`/${page}`);
  };

  return (
    <>
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login onNavigate={handleNavigate} />} />
        <Route path="/register" element={user ? <Navigate to="/dashboard" replace /> : <Register onNavigate={handleNavigate} />} />
        
        {/* Private Dashboard Hubs */}
        <Route 
          path="/dashboard" 
          element={
            <PrivateRoute activeTab={activeTab} onTabChange={handleTabChange} onOpenCommandPalette={() => setCommandPaletteOpen(true)}>
              <Dashboard />
            </PrivateRoute>
          } 
        />
        
        <Route 
          path="/settings" 
          element={
            <PrivateRoute activeTab={activeTab} onTabChange={handleTabChange} onOpenCommandPalette={() => setCommandPaletteOpen(true)}>
              <Settings />
            </PrivateRoute>
          } 
        />
        
        <Route 
          path="/reports" 
          element={
            <PrivateRoute activeTab={activeTab} onTabChange={handleTabChange} onOpenCommandPalette={() => setCommandPaletteOpen(true)}>
              <Reports />
            </PrivateRoute>
          } 
        />

        <Route 
          path="/appointments" 
          element={
            <PrivateRoute activeTab={activeTab} onTabChange={handleTabChange} onOpenCommandPalette={() => setCommandPaletteOpen(true)}>
              <Appointments />
            </PrivateRoute>
          } 
        />

        <Route 
          path="/doctors" 
          element={
            <PrivateRoute activeTab={activeTab} onTabChange={handleTabChange} onOpenCommandPalette={() => setCommandPaletteOpen(true)}>
              <Doctors />
            </PrivateRoute>
          } 
        />

        <Route 
          path="/prescriptions" 
          element={
            <PrivateRoute activeTab={activeTab} onTabChange={handleTabChange} onOpenCommandPalette={() => setCommandPaletteOpen(true)}>
              <Placeholder />
            </PrivateRoute>
          } 
        />

        <Route 
          path="/insurance" 
          element={
            <PrivateRoute activeTab={activeTab} onTabChange={handleTabChange} onOpenCommandPalette={() => setCommandPaletteOpen(true)}>
              <Placeholder />
            </PrivateRoute>
          } 
        />

        <Route 
          path="/payments" 
          element={
            <PrivateRoute activeTab={activeTab} onTabChange={handleTabChange} onOpenCommandPalette={() => setCommandPaletteOpen(true)}>
              <Placeholder />
            </PrivateRoute>
          } 
        />

        <Route 
          path="/messages" 
          element={
            <PrivateRoute activeTab={activeTab} onTabChange={handleTabChange} onOpenCommandPalette={() => setCommandPaletteOpen(true)}>
              <Placeholder />
            </PrivateRoute>
          } 
        />

        {/* Fallbacks */}
        <Route path="*" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />
      </Routes>

      {/* Global Interactive Overlays */}
      
      <CommandPalette 
        isOpen={commandPaletteOpen} 
        onClose={() => setCommandPaletteOpen(false)}
        navigateTo={handleTabChange}
      />
      
      {user && (
        <VoiceNavigation navigateTo={handleTabChange} />
      )}
    </>
  );
};

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="App select-none">
          <AppRoutes />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
