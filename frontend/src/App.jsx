import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Landing from './pages/Landing';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';

import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Student/Dashboard';
import Profile from './pages/Student/Profile';
import RecruiterDashboard from './pages/Recruiter/Dashboard';
import AdminDashboard from './pages/Admin/Dashboard';
import Analytics from './pages/Analytics/Analytics';
import Notifications from './pages/Notifications/Notifications';
import AIModule from './pages/AI/AIModule';
import PlacementTracker from './pages/Placement/PlacementTracker';
import InterviewModule from './pages/Interviews/InterviewModule';
import Settings from './pages/Settings/Settings';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes without Layout */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Protected Routes with Sidebar Layout */}
        <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/recruiter-dashboard" element={<RecruiterDashboard />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/ai-module" element={<AIModule />} />
            <Route path="/placement-tracker" element={<PlacementTracker />} />
            <Route path="/interviews" element={<InterviewModule />} />
            <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
