import { Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './components/auth/AuthPage';
import ApplicationPortal from './components/portal/ApplicationPortal';
import BorrowerDashboard from './components/dashboard/BorrowerDashboard';
import AdminDashboard from './components/dashboard/AdminDashboard';
import ProtectedRoute from './components/auth/ProtectedRoute';
import { useAuth } from './context/AuthContext';

export default function App() {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="min-h-screen bg-surface">
      <Routes>
        <Route path="/login" element={
          isAuthenticated ? 
            <Navigate to={user?.role === 'admin' ? '/dashboard' : '/applications'} replace /> 
            : <AuthPage />
        } />
        
        {/* Root redirect based on role */}
        <Route path="/" element={
          isAuthenticated ? 
            <Navigate to={user?.role === 'admin' ? '/dashboard' : '/applications'} replace /> 
            : <Navigate to="/login" replace />
        } />

        {/* Protected Portal Routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        } />

        <Route path="/applications" element={
          <ProtectedRoute allowedRoles={['admin', 'user']}>
            {/* Borrowers see the Applications landing; admins keep ApplicationPortal for management */}
            {user?.role === 'user' ? <BorrowerDashboard /> : <ApplicationPortal />}
          </ProtectedRoute>
        } />

        <Route path="/repayments" element={
          <ProtectedRoute allowedRoles={['admin', 'user']}>
            <ApplicationPortal />
          </ProtectedRoute>
        } />

        <Route path="/documents" element={
          <ProtectedRoute allowedRoles={['admin', 'user']}>
            <ApplicationPortal />
          </ProtectedRoute>
        } />

        <Route path="/settings" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <ApplicationPortal />
          </ProtectedRoute>
        } />
        
        {/* Catch-all route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

