import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
import OwnerDashboard from './pages/OwnerDashboard';

const ProtectedRoute = ({ children, allowedRoles }: { children: React.ReactNode, allowedRoles: string[] }) => {
  const { user, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) return <Navigate to="/login" />;
  if (user && !allowedRoles.includes(user.role)) return <Navigate to="/login" />;
  
  return <>{children}</>;
};

const DashboardRouter = () => {
  const { user, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) return <Navigate to="/login" />;
  
  if (user?.role === 'SYSTEM_ADMIN') return <Navigate to="/admin" />;
  if (user?.role === 'STORE_OWNER') return <Navigate to="/owner" />;
  return <Navigate to="/user" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<DashboardRouter />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin/*" element={
            <ProtectedRoute allowedRoles={['SYSTEM_ADMIN']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path="/user/*" element={
            <ProtectedRoute allowedRoles={['NORMAL_USER']}>
              <UserDashboard />
            </ProtectedRoute>
          } />
          <Route path="/owner/*" element={
            <ProtectedRoute allowedRoles={['STORE_OWNER']}>
              <OwnerDashboard />
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
