import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import DashboardLayout from './components/DashboardLayout';
import UsersPage from './pages/Users';
import UserDetails from './pages/UserDetails';
import './styles/globals.scss';

const DashboardHome: React.FC = () => (
  <div style={{ padding: 40 }}>
    <h1 style={{ color: '#213F7D', fontSize: 24, fontWeight: 600 }}>Dashboard</h1>
    <p style={{ color: '#545F7D', marginTop: 12 }}>Welcome to Lendsqr Admin. Navigate using the sidebar.</p>
  </div>
);

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/dashboard"
          element={<DashboardLayout><DashboardHome /></DashboardLayout>}
        />
        <Route
          path="/dashboard/users"
          element={<DashboardLayout><UsersPage /></DashboardLayout>}
        />
        <Route
          path="/dashboard/users/:id"
          element={<DashboardLayout><UserDetails /></DashboardLayout>}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
