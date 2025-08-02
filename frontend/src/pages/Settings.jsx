import { DashboardLayout } from '../components/Layout/DashboardLayout';
import '../styles/dashboardPages.css';

export const Settings = () => {
  return (
    <DashboardLayout className="settings-bg">
      <div className="page-container">
        <div className="page-header">
          <h1>Settings</h1>
          <p>Configure your QuickDesk preferences and account settings</p>
        </div>
        
        <div className="coming-soon">
          <h2>⚙️ Coming Soon</h2>
          <p>Settings and configuration options are being developed. Stay tuned!</p>
        </div>
      </div>
    </DashboardLayout>
  );
};
