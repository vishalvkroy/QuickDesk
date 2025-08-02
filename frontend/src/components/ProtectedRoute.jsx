import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LoadingSpinner } from './LoadingSpinner';

const ProtectedRoute = ({ userType = null, roles = [] }) => {
  const { currentUser, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <LoadingSpinner fullPage />;
  }

  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // User type-based access control
  if (userType && currentUser.userType !== userType) {
    const redirectPath = userType === 'business' ? '/customer-portal' : '/dashboard';
    return <Navigate to={redirectPath} replace />;
  }

  // Role-based access control
  if (roles.length > 0 && !roles.some(role => currentUser.roles?.includes(role))) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;