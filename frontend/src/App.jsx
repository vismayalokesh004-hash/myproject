import React from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

import MainLayout from './components/layout/MainLayout';
import Dashboard from './components/dashboard/Dashboard';
import Reports from './components/pages/Reports';
import MapPage from './components/pages/MapPage';
import Archive from './components/pages/Archive';
import History from './components/pages/History';
import Settings from './components/pages/Settings';
import LiveDetection from './components/pages/LiveDetection';
import LoginPage from './components/pages/LoginPage';
import AnalyticsPage from './components/pages/AnalyticsPage';

import { DetectionProvider } from './context/DetectionContext';
import { SettingsProvider } from './context/SettingsContext';
import {
  AuthProvider,
  useAuth
} from './context/AuthContext';

// 🔐 Protected Route
function PrivateRoute({ children }) {

  const { user } = useAuth();

  return user
    ? children
    : <Navigate to="/login" />;

}

function App() {

  return (
    <AuthProvider>

      <SettingsProvider>

        <DetectionProvider>

          <BrowserRouter>

            <Routes>

              {/* 🔐 LOGIN PAGE */}
              <Route
                path="/login"
                element={<LoginPage />}
              />

              {/* 🔒 PROTECTED APP */}
              <Route
                path="/*"
                element={
                  <PrivateRoute>

                    <MainLayout>

                      <Routes>

                        {/* Dashboard */}
                        <Route
                          path="/"
                          element={<Dashboard />}
                        />

                        {/* Live Detection */}
                        <Route
                          path="/live"
                          element={<LiveDetection />}
                        />

                        {/* Reports */}
                        <Route
                          path="/reports"
                          element={<Reports />}
                        />

                        {/* Map */}
                        <Route
                          path="/map"
                          element={<MapPage />}
                        />

                        {/* Analytics */}
                        <Route
                          path="/analytics"
                          element={<AnalyticsPage />}
                        />

                        {/* Archive */}
                        <Route
                          path="/archive"
                          element={<Archive />}
                        />

                        {/* History */}
                        <Route
                          path="/history"
                          element={<History />}
                        />

                        {/* Settings */}
                        <Route
                          path="/settings"
                          element={<Settings />}
                        />

                      </Routes>

                    </MainLayout>

                  </PrivateRoute>
                }
              />

            </Routes>

          </BrowserRouter>

        </DetectionProvider>

      </SettingsProvider>

    </AuthProvider>
  );
}

export default App;