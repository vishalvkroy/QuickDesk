import { useEffect, useState } from 'react';
import { 
  FiPlus, FiFilter, FiSearch, FiMoreVertical, FiClock, 
  FiUser, FiTag, FiAlertCircle, FiCheckCircle, 
  FiSend, FiPaperclip, FiRefreshCw, FiEdit3
} from 'react-icons/fi';
import API from '../utils/api';
import './TicketManagement.css';

export const TicketManagement = () => {
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTicket, setNewTicket] = useState({
    subject: '',
    description: '',
    priority: 'medium',
    category: 'general'
  });

  useEffect(() => {
    fetchTickets();
  }, [filter]);

  const fetchTickets = async () => {
    try {
      setLoading(true);
      const response = await API.get(`/tickets${filter !== 'all' ? `?status=${filter}` : ''}`);
      setTickets(response.data.data.tickets);
    } catch (err) {
      setError('Failed to fetch tickets');
    } finally {
      setLoading(false);
    }
  };

  const handleTicketSelect = async (ticketId) => {
    try {
      const response = await API.get(`/tickets/${ticketId}`);
      setSelectedTicket(response.data.data.ticket);
    } catch (err) {
      setError('Failed to fetch ticket details');
    }
  };

  const handleAddMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedTicket) return;

    try {
      await API.post(`/tickets/${selectedTicket._id}/messages`, {
        content: newMessage,
        isInternal: false
      });
      
      setNewMessage('');
      // Refresh ticket details
      handleTicketSelect(selectedTicket._id);
    } catch (err) {
      setError('Failed to add message');
    }
  };

  const handleStatusUpdate = async (ticketId, newStatus) => {
    try {
      await API.patch(`/tickets/${ticketId}`, {
        status: newStatus
      });
      
      // Refresh tickets list and selected ticket
      fetchTickets();
      if (selectedTicket && selectedTicket._id === ticketId) {
        handleTicketSelect(ticketId);
      }
    } catch (err) {
      setError('Failed to update ticket status');
    }
  };

  const getPriorityColor = (priority) => {
    const colors = {
      low: '#28a745',
      medium: '#ffc107',
      high: '#fd7e14',
      urgent: '#dc3545'
    };
    return colors[priority] || '#6c757d';
  };

  const getStatusColor = (status) => {
    const colors = {
      open: '#007bff',
      'in-progress': '#ffc107',
      resolved: '#28a745',
      closed: '#6c757d'
    };
    return colors[status] || '#6c757d';
  };

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    try {
      await API.post('/tickets', newTicket);
      setShowCreateModal(false);
      setNewTicket({ subject: '', description: '', priority: 'medium', category: 'general' });
      fetchTickets();
    } catch (err) {
      setError('Failed to create ticket');
    }
  };

  const filteredTickets = tickets.filter(ticket => 
    ticket.subject?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ticket.ticketNumber?.toString().includes(searchQuery) ||
    ticket.customer?.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <div className="loading">Loading tickets...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="ticket-management">
      {/* Professional Header */}
      <div className="tickets-toolbar">
        <div className="toolbar-left">
          <h1>Tickets</h1>
          <div className="toolbar-search">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search tickets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>
        
        <div className="toolbar-right">
          <div className="toolbar-filters">
            <select 
              value={filter} 
              onChange={(e) => setFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Status</option>
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          </div>
          
          <button 
            className="create-ticket-btn"
            onClick={() => setShowCreateModal(true)}
          >
            <FiPlus size={16} />
            New Ticket
          </button>
          
          <button 
            className="refresh-btn"
            onClick={fetchTickets}
          >
            <FiRefreshCw size={16} />
          </button>
        </div>
      </div>

      <div className="ticket-layout">
        <div className="ticket-list">
          <h3>Tickets ({filteredTickets.length})</h3>
          {filteredTickets.map(ticket => (
            <div 
              key={ticket._id}
              className={`ticket-item ${selectedTicket?._id === ticket._id ? 'selected' : ''}`}
              onClick={() => handleTicketSelect(ticket._id)}
            >
              <div className="ticket-item-header">
                <h4>#{ticket.ticketNumber}</h4>
                <span 
                  className="priority-badge"
                  style={{ backgroundColor: getPriorityColor(ticket.priority) }}
                >
                  {ticket.priority}
                </span>
              </div>
              <p className="ticket-subject">{ticket.subject}</p>
              <div className="ticket-meta">
                <span 
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(ticket.status) }}
                >
                  {ticket.status}
                </span>
                <span className="ticket-date">
                  {new Date(ticket.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="ticket-details">
          {selectedTicket ? (
            <>
              <div className="ticket-details-header">
                <h2>#{selectedTicket.ticketNumber}</h2>
                <div className="ticket-actions">
                  <select 
                    value={selectedTicket.status}
                    onChange={(e) => handleStatusUpdate(selectedTicket._id, e.target.value)}
                    className="status-select"
                  >
                    <option value="open">Open</option>
                    <option value="in-progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
              </div>

              <div className="ticket-info">
                <h3>{selectedTicket.subject}</h3>
                <div className="ticket-metadata">
                  <div className="metadata-item">
                    <strong>Customer:</strong> {selectedTicket.customer?.name || 'Unknown'}
                  </div>
                  <div className="metadata-item">
                    <strong>Priority:</strong> 
                    <span 
                      className="priority-badge"
                      style={{ backgroundColor: getPriorityColor(selectedTicket.priority) }}
                    >
                      {selectedTicket.priority}
                    </span>
                  </div>
                  <div className="metadata-item">
                    <strong>Category:</strong> {selectedTicket.category}
                  </div>
                  <div className="metadata-item">
                    <strong>Created:</strong> {new Date(selectedTicket.createdAt).toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="ticket-messages">
                <h4>Messages</h4>
                <div className="messages-list">
                  {selectedTicket.messages?.map((message, index) => (
                    <div key={index} className={`message ${message.isInternal ? 'internal' : 'customer'}`}>
                      <div className="message-header">
                        <strong>{message.sender?.name || 'System'}</strong>
                        <span className="message-time">
                          {new Date(message.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <p className="message-content">{message.content}</p>
                    </div>
                  ))}
                </div>
              </div>

              <form onSubmit={handleAddMessage} className="add-message-form">
                <textarea
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type your message..."
                  className="message-input"
                  rows="3"
                />
                <button type="submit" className="send-message-btn">
                  Send Message
                </button>
              </form>
            </>
          ) : (
            <div className="no-ticket-selected">
              <p>Select a ticket to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
