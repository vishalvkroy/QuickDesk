import { DashboardNav } from '../Navigation/DashboardNav';
import './DashboardLayout.css';

export const DashboardLayout = ({ children, className = '', backgroundImage = null }) => {
  return (
    <div className="dashboard-layout">
      <DashboardNav />
      <div 
        className={`dashboard-content ${className}`}
        style={{
          backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        }}
      >
        <div className="dashboard-content-inner">
          {children}
        </div>
      </div>
    </div>
  );
};
