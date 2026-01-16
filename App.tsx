import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { LandingPage } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { LiveScan } from './pages/LiveScan';
import { Analysis } from './pages/Analysis';
import { Simulation } from './pages/Simulation';
import { History } from './pages/History';
import { Settings } from './pages/Settings';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<LandingPage />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="live" element={<LiveScan />} />
          <Route path="analysis" element={<Analysis />} />
          <Route path="simulation" element={<Simulation />} />
          <Route path="history" element={<History />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
