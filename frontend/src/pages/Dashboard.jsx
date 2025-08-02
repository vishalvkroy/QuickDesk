import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DashboardLayout } from '../components/Layout/DashboardLayout';
import { 
  FiTrendingUp, 
  FiUsers, 
  FiClock, 
  FiCheckCircle, 
  FiAlertCircle, 
  FiArrowUp, 
  FiArrowDown,
  FiPlus,
  FiZap,
  FiTarget,
  FiMessageSquare,
  FiStar,
  FiActivity,
  FiCalendar,
  FiFilter,
  FiBook
} from 'react-icons/fi';
import API from '../utils/api';
import './Dashboard.css';
import AIChat from '../components/AIChat/AIChat';

const BusinessDashboard = () => {
  const { currentUser } = useAuth();
  const [dashboardData, setDashboardData] = useState({
    ticketStats: { total: 0, open: 0, closed: 0, pending: 0, solved: 0 },
    customerStats: { total: 0, active: 0, new: 0, satisfaction: 0 },
    performanceStats: { responseTime: '0m', resolutionTime: '0h', firstContact: 0 },
    recentTickets: [],
    aiInsights: []
  });
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('week');
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch tickets and statistics for business dashboard
        const [ticketsResponse, statsResponse] = await Promise.all([
          API.get(`/tickets/business?range=${timeRange}`),
          API.get(`/tickets/stats?range=${timeRange}`)
        ]);

        const tickets = ticketsResponse.data.data || [];
        const stats = statsResponse.data.data || {};

        setDashboardData({
          ticketStats: {
            total: tickets.length,
            open: tickets.filter(t => t.status === 'open').length,
            closed: tickets.filter(t => t.status === 'closed').length,
            pending: tickets.filter(t => t.status === 'pending').length,
            solved: tickets.filter(t => t.status === 'solved').length
          },
          customerStats: {
            total: stats.totalCustomers || 0,
            active: stats.activeCustomers || 0,
            new: stats.newCustomers || 0,
            satisfaction: stats.averageSatisfaction || 0
          },
          performanceStats: {
            responseTime: stats.avgResponseTime || '0m',
            resolutionTime: stats.avgResolutionTime || '0h',
            firstContact: stats.firstContactResolution || 0
          },
          recentTickets: tickets.slice(0, 5).map(ticket => ({
            id: `#${ticket.ticketNumber}`,
            customer: ticket.customer?.name || 'Unknown',
            subject: ticket.subject,
            status: ticket.status,
            priority: ticket.priority || 'medium',
            created: new Date(ticket.createdAt).toLocaleString()
          })),
          aiInsights: [
            { type: 'trend', message: `Ticket volume ${stats.volumeChange > 0 ? 'increased' : 'decreased'} by ${Math.abs(stats.volumeChange || 0)}% this ${timeRange}`, icon: FiTrendingUp },
            { type: 'satisfaction', message: `Customer satisfaction: ${stats.averageSatisfaction || 0}/5.0`, icon: FiStar },
            { type: 'efficiency', message: `Average response time: ${stats.avgResponseTime || '0m'}`, icon: FiClock },
          ]
        });
      } catch (err) {
        console.error('Dashboard error:', err);
        setError('Failed to load dashboard data');
        // Set fallback data
        setDashboardData({
          ticketStats: { total: 0, open: 0, closed: 0, pending: 0, solved: 0 },
          customerStats: { total: 0, active: 0, new: 0, satisfaction: 0 },
          performanceStats: { responseTime: '0m', resolutionTime: '0h', firstContact: 0 },
          recentTickets: [],
          aiInsights: [
            { type: 'trend', message: 'No data available', icon: FiTrendingUp },
            { type: 'satisfaction', message: 'No satisfaction data', icon: FiStar },
            { type: 'efficiency', message: 'No performance data', icon: FiClock },
          ]
        });
      } finally {
        setLoading(false);
      }
    };
    
    fetchDashboardData();
  }, [timeRange]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return '#f97316';
      case 'pending': return '#eab308';
      case 'solved': return '#22c55e';
      case 'closed': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f97316';
      case 'low': return '#22c55e';
      default: return '#6b7280';
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="dashboard-loading">
          <div className="loading-spinner">
            <FiActivity className="spinner-icon" />
            <p>Loading your dashboard...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="dashboard-container">
        {/* Dashboard Header */}
        <div className="dashboard-header">
          <div className="header-content">
            <div className="header-info">
              <h1>Good morning, {currentUser?.name?.split(' ')[0] || 'Agent'}! 🚀</h1>
              <p className="header-subtitle">Here's what's happening with your support today</p>
            </div>
            <div className="header-actions">
              <div className="time-filter">
                <FiCalendar className="filter-icon" />
                <select 
                  value={timeRange} 
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="time-select"
                >
                  <option value="today">Today</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                  <option value="quarter">This Quarter</option>
                </select>
              </div>
              <Link to="/tickets/new" className="btn btn-primary">
                <FiPlus className="btn-icon" />
                New Ticket
              </Link>
            </div>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="metrics-grid">
          <div className="metric-card primary">
            <div className="metric-header">
              <div className="metric-icon">
                <FiMessageSquare />
              </div>
              <div className="metric-trend positive">
                <FiArrowUp size={14} />
                <span>12%</span>
              </div>
            </div>
            <div className="metric-content">
              <div className="metric-number">{dashboardData.ticketStats.total}</div>
              <div className="metric-label">Total Tickets</div>
              <div className="metric-sublabel">vs last {timeRange}</div>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-header">
              <div className="metric-icon">
                <FiClock />
              </div>
              <div className="metric-trend positive">
                <FiArrowDown size={14} />
                <span>8%</span>
              </div>
            </div>
            <div className="metric-content">
              <div className="metric-number">{dashboardData.performanceStats.responseTime}</div>
              <div className="metric-label">Avg Response Time</div>
              <div className="metric-sublabel">Target: &lt; 5min</div>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-header">
              <div className="metric-icon">
                <FiStar />
              </div>
              <div className="metric-trend positive">
                <FiArrowUp size={14} />
                <span>3%</span>
              </div>
            </div>
            <div className="metric-content">
              <div className="metric-number">{dashboardData.customerStats.satisfaction}</div>
              <div className="metric-label">Customer Satisfaction</div>
              <div className="metric-sublabel">out of 5.0</div>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-header">
              <div className="metric-icon">
                <FiCheckCircle />
              </div>
              <div className="metric-trend positive">
                <FiArrowUp size={14} />
                <span>15%</span>
              </div>
            </div>
            <div className="metric-content">
              <div className="metric-number">{dashboardData.performanceStats.firstContact}%</div>
              <div className="metric-label">First Contact Resolution</div>
              <div className="metric-sublabel">Industry: 70%</div>
            </div>
          </div>
        </div>

        {/* Main Dashboard Content */}
        <div className="dashboard-content-grid">
          {/* Ticket Status Overview */}
          <div className="dashboard-widget ticket-overview">
            <div className="widget-header">
              <h3>Ticket Status Overview</h3>
              <Link to="/tickets" className="widget-action">View All</Link>
            </div>
            <div className="status-grid">
              <div className="status-item">
                <div className="status-number" style={{ color: '#f97316' }}>{dashboardData.ticketStats.open}</div>
                <div className="status-label">Open Tickets</div>
                <div className="status-bar">
                  <div className="status-fill" style={{ width: `${(dashboardData.ticketStats.open / dashboardData.ticketStats.total) * 100}%`, backgroundColor: '#f97316' }}></div>
                </div>
              </div>
              <div className="status-item">
                <div className="status-number" style={{ color: '#eab308' }}>{dashboardData.ticketStats.pending}</div>
                <div className="status-label">Pending</div>
                <div className="status-bar">
                  <div className="status-fill" style={{ width: `${(dashboardData.ticketStats.pending / dashboardData.ticketStats.total) * 100}%`, backgroundColor: '#eab308' }}></div>
                </div>
              </div>
              <div className="status-item">
                <div className="status-number" style={{ color: '#22c55e' }}>{dashboardData.ticketStats.solved}</div>
                <div className="status-label">Solved</div>
                <div className="status-bar">
                  <div className="status-fill" style={{ width: `${(dashboardData.ticketStats.solved / dashboardData.ticketStats.total) * 100}%`, backgroundColor: '#22c55e' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Tickets */}
          <div className="dashboard-widget recent-tickets">
            <div className="widget-header">
              <h3>Recent Tickets</h3>
              <div className="widget-actions">
                <button className="widget-filter">
                  <FiFilter size={16} />
                </button>
                <Link to="/tickets" className="widget-action">View All</Link>
              </div>
            </div>
            <div className="tickets-list">
              {dashboardData.recentTickets.map((ticket, index) => (
                <div key={index} className="ticket-item">
                  <div className="ticket-info">
                    <div className="ticket-header">
                      <span className="ticket-id">{ticket.id}</span>
                      <div className="ticket-badges">
                        <span 
                          className="priority-badge" 
                          style={{ backgroundColor: getPriorityColor(ticket.priority) }}
                        >
                          {ticket.priority}
                        </span>
                        <span 
                          className="status-badge" 
                          style={{ backgroundColor: getStatusColor(ticket.status) }}
                        >
                          {ticket.status}
                        </span>
                      </div>
                    </div>
                    <div className="ticket-subject">{ticket.subject}</div>
                    <div className="ticket-meta">
                      <span className="ticket-customer">{ticket.customer}</span>
                      <span className="ticket-time">{ticket.created}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Insights */}
          <div className="dashboard-widget ai-insights">
            <div className="widget-header">
              <h3>
                <FiZap className="ai-icon" />
                AI Insights
              </h3>
              <div className="ai-badge">AI</div>
            </div>
            <div className="insights-list">
              {dashboardData.aiInsights.map((insight, index) => {
                const Icon = insight.icon;
                return (
                  <div key={index} className="insight-item">
                    <div className="insight-icon">
                      <Icon size={16} />
                    </div>
                    <div className="insight-content">
                      <p>{insight.message}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="insights-action">
              <Link to="/analytics" className="btn btn-outline">
                View Detailed Analytics
              </Link>
            </div>
          </div>

{/* Quick Actions */}
          <div className="dashboard-widget quick-actions">
            <div className="widget-header">
              <h3>Quick Actions</h3>
            </div>
            <div className="actions-grid">
              <Link to="/tickets/new" className="action-item">
                <FiPlus className="action-icon" />
                <span>Create Ticket</span>
              </Link>
              <Link to="/customers" className="action-item">
                <FiUsers className="action-icon" />
                <span>View Customers</span>
              </Link>
              <Link to="/analytics" className="action-item">
                <FiActivity className="action-icon" />
                <span>Analytics</span>
              </Link>
              <Link to="/settings" className="action-item">
                <FiTarget className="action-icon" />
                <span>Settings</span>
              </Link>
              <Link to="/knowledge-base" className="action-item">
                <FiBook className="action-icon" />
                <span>Knowledge Base</span>
              </Link>
            </div>
          </div>

          {/* AI Chatbot Integration */}
          <div className="dashboard-widget ai-chat">
            <div className="widget-header">
              <h3>AI Chatbot</h3>
            </div>
            <AIChat embedded={true} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default BusinessDashboard;
