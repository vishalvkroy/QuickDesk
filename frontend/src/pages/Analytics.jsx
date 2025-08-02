import { DashboardLayout } from '../components/Layout/DashboardLayout';
import '../styles/dashboardPages.css';

export const Analytics = () => {
  return (
    <DashboardLayout className="analytics-bg">
      <div className="page-container">
        <div className="page-header">
          <h1>Analytics & Reports</h1>
          <p>Track your support performance with detailed analytics</p>
        </div>
        
        <div className="coming-soon">
          <h2>📊 Coming Soon</h2>
          <p>Advanced analytics and reporting features are being developed. Stay tuned!</p>
        </div>
      </div>
    </DashboardLayout>
  );
};
