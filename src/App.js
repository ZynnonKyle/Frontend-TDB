import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import DashboardAdmin from './pages/DashboardAdmin';
import CourseTopic from './pages/CourseTopic';
import TestEncodingAndEditing from './pages/TestEncodingAndEditing';
import TestGeneration from './pages/TestGeneration';

function App() {
  return (
    <Router>
      <AuthProvider>
        <ThemeProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Dashboard />} />
            <Route path="/admin" element={<DashboardAdmin />} />
            <Route path="/course-topic/:departmentCode" element={<CourseTopic />} />
            <Route path="/test-encoding" element={<TestEncodingAndEditing />} />
            <Route path="/test-generation" element={<TestGeneration />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ThemeProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
