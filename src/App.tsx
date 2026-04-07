/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Assessment from './pages/Assessment';
import Chat from './pages/Chat';
import Results from './pages/Results';
import Achievements from './pages/Achievements';
import Settings from './pages/Settings';
import CareerExplorer from './pages/CareerExplorer';
import { AuthProvider } from './contexts/AuthContext';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/assessment" element={<Assessment />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/results" element={<Results />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/explorer" element={<CareerExplorer />} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}
