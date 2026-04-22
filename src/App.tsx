import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Dashboard } from './pages/Dashboard';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Profile } from './pages/Profile';
import { AuthLayout } from './components/AuthLayout';
import { ProtectedLayout } from './components/ProtectedLayout';
import { AdminProtectedLayout } from './components/AdminProtectedLayout';
import { Complaints } from './pages/Complaints';
import { AIAssistant } from './pages/AIAssistant';
import { Agriculture } from './pages/Agriculture';
import { Healthcare } from './pages/Healthcare';
import { Banking } from './pages/Banking';
import { Emergency } from './pages/Emergency';
import { Home } from './pages/Home';
import { AdminDashboard } from './pages/AdminDashboard';
import { Announcements } from './pages/Announcements';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/announcements" element={<Announcements />} />

        {/* Auth routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Admin routes - Protected */}
        <Route element={<AdminProtectedLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>

        {/* Protected routes */}
        <Route element={<ProtectedLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/complaints" element={<Complaints />} />
          <Route path="/ai-assistant" element={<AIAssistant />} />
          <Route path="/agriculture" element={<Agriculture />} />
          <Route path="/healthcare" element={<Healthcare />} />
          <Route path="/banking" element={<Banking />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App