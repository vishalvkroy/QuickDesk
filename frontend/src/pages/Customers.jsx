import { DashboardLayout } from '../components/Layout/DashboardLayout';
import '../styles/dashboardPages.css';

export const Customers = () => {
  return (
    <DashboardLayout className="customers-bg">
      <div className="page-container">
        <div className="page-header">
          <h1>Customer Management</h1>
          <p>Manage your customers and their information</p>
        </div>
        
        <div className="coming-soon">
          <h2>🚧 Coming Soon</h2>
          <p>Customer management features are being developed. Stay tuned!</p>
        </div>
      </div>
    </DashboardLayout>
  );
};
