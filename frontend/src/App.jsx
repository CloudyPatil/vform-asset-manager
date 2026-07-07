import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Layout from './components/Layout/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Assets from './pages/Assets';
import Users from './pages/Users';
import Assignments from './pages/Assignments';
import MaintenancePage from './pages/Maintenance';
import Categories from './pages/Categories';
import Requests from './pages/Requests';
import Reports from './pages/Reports';
import AssetDetail from './pages/AssetDetail';

const ProtectedRoute = ({ children, roles }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" />;
  return children;
};

export default function App() {
  const { user, loading } = useAuth();
  if (loading) return (
    <div className="flex items-center justify-center h-screen bg-secondary">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-white font-semibold">Loading Vform AMS...</p>
      </div>
    </div>
  );

  return (
    <Routes>
      <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
      <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="assets" element={<Assets />} />
        <Route path="categories" element={<ProtectedRoute roles={['admin', 'manager']}><Categories /></ProtectedRoute>} />
        <Route path="assets/:id" element={<AssetDetail />} />
        <Route path="users" element={<ProtectedRoute roles={['admin', 'manager']}><Users /></ProtectedRoute>} />
        <Route path="assignments" element={<Assignments />} />
        <Route path="maintenance" element={<MaintenancePage />} />
        <Route path="requests" element={<Requests />} />
        <Route path="reports" element={<ProtectedRoute roles={['admin', 'manager']}><Reports /></ProtectedRoute>} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
}