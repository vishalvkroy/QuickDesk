import { useAuth } from '../context/AuthContext';
import BusinessDashboard from './Dashboard';
import CustomerDashboard from './CustomerDashboard';

const DashboardRouter = () => {
  const { currentUser } = useAuth();

  // Route to appropriate dashboard based on user type
  if (currentUser?.userType === 'business') {
    return <BusinessDashboard />;
  }
  
  return <CustomerDashboard />;
};

export default DashboardRouter;
