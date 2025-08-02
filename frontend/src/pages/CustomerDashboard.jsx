import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DashboardLayout } from '../components/Layout/DashboardLayout';
import { 
  FiPlus, 
  FiMessageCircle, 
  FiClock, 
  FiCheckCircle, 
  FiTag, 
  FiBarChart2,
  FiRefreshCw,
  FiUser,
  FiSearch,
  FiFilter,
  FiEye,
  FiSend,
  FiAlertCircle,
  FiTrendingUp,
  FiCalendar,
  FiSettings,
  FiHelpCircle
} from 'react-icons/fi';
import API from '../utils/api';
import './Dashboard.css';

const CustomerDashboard = () => {
  const { currentUser } = useAuth();
  const [dashboardData, setDashboardData] = useState({
    tickets: [],
    ticketStats: { total: 0, open: 0, pending: 0, solved: 0, closed: 0 },
    businesses: [],
    recentActivity: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showNewTicketModal, setShowNewTicketModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [newTicket, setNewTicket] = useState({
    subject: '',
    description: '',
    priority: 'medium',
    category: 'general',
    businessId: ''
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError('');
        
        // Fetch customer's tickets
        const [ticketsResponse, businessesResponse] = await Promise.all([
          API.get('/tickets/my-tickets'),
          API.get('/tickets/businesses')
        ]);
        
        const tickets = ticketsResponse.data.data || [];
        const businesses = businessesResponse.data.data.businesses || [];
        
        setDashboardData({
          tickets,
          ticketStats: {
            total: tickets.length,
            open: tickets.filter(ticket => ticket.status === 'open').length,
            pending: tickets.filter(ticket => ticket.status === 'pending').length,
            solved: tickets.filter(ticket => ticket.status === 'solved').length,
            closed: tickets.filter(ticket => ticket.status === 'closed').length
          },
          businesses,
          recentActivity: tickets.slice(0, 5).map(ticket => ({
            type: 'ticket_update',
            message: `Ticket "${ticket.subject}" status: ${ticket.status}`,
            timestamp: ticket.updatedAt || ticket.createdAt
          }))
        });
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
        setError('Failed to load dashboard data. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="dashboard-loading">
          <div className="loading-spinner">
            <FiRefreshCw className="spinner-icon" />
            <p>Loading your dashboard...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div className="header-content">
            <div className="header-info">
              <h1>Welcome, {currentUser?.name?.split(' ')[0] || 'Customer'}!</h1>
              <p className="header-subtitle">Here are your ticket updates</p>
            </div>
            <div className="header-actions">
              <Link to="/tickets/new" className="btn btn-primary">
                <FiPlus className="btn-icon" />
                New Ticket
              </Link>
            </div>
          </div>
        </div>

        <div className="dashboard-content-grid">
          <div className="dashboard-widget ticket-overview">
            <div className="widget-header">
              <h3>Ticket Overview</h3>
            </div>
            <div className="status-grid">
              <div className="status-item">
                <div className="status-number">{dashboardData.ticketStats.open}</div>
                <div className="status-label">Open Tickets</div>
              </div>
              <div className="status-item">
                <div className="status-number">{dashboardData.ticketStats.pending}</div>
                <div className="status-label">Pending Tickets</div>
              </div>
              <div className="status-item">
                <div className="status-number">{dashboardData.ticketStats.solved}</div>
                <div className="status-label">Solved Tickets</div>
              </div>
            </div>
          </div>

          <div className="dashboard-widget recent-tickets">
            <div className="widget-header">
              <h3>Your Recent Tickets</h3>
              <Link to="/tickets" className="widget-action">View All</Link>
            </div>
            <div className="tickets-list">
              {dashboardData.tickets.map((ticket, index) => (
                <div key={index} className="ticket-item">
                  <div className="ticket-info">
                    <div className="ticket-subject">{ticket.subject}</div>
                    <div className="ticket-meta">
                      <span className="ticket-status">{ticket.status}</span>
                      <span className="ticket-time">{new Date(ticket.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CustomerDashboard;

