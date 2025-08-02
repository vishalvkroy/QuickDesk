import { DashboardLayout } from '../components/Layout/DashboardLayout';
import { TicketManagement } from './TicketManagement';

export const Tickets = () => {
  return (
    <DashboardLayout className="tickets-bg">
      <TicketManagement />
    </DashboardLayout>
  );
};
