import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Context
import { AppProvider } from './context/AppContext';

// Components
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ApiStatus from './components/ApiStatus';

// Pages
import Dashboard from './pages/Dashboard';
import Recommendations from './pages/Recommendations';
import DataAnalysis from './pages/DataAnalysis';
import About from './pages/About';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-secondary-50">
          {/* Toast notifications */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#10b981',
                  secondary: '#fff',
                },
              },
              error: {
                duration: 5000,
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
          />
          
          {/* Header */}
          <Header />
          
          {/* Main layout */}
          <div className="flex">
            {/* Sidebar */}
            <Sidebar />
            
            {/* Main content */}
            <main className="flex-1 p-6 ml-64">
              <div className="max-w-7xl mx-auto">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/recommendations" element={<Recommendations />} />
                  <Route path="/analysis" element={<DataAnalysis />} />
                  <Route path="/about" element={<About />} />
                </Routes>
              </div>
            </main>
          </div>
          
          {/* API Status indicator */}
          <ApiStatus />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;