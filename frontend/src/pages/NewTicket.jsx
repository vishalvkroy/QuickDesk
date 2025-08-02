import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import API from '../utils/api';
import { FiPlus, FiArrowLeft } from 'react-icons/fi';
import { DashboardLayout } from '../components/Layout/DashboardLayout';

const NewTicket = () => {
  const navigate = useNavigate();
  const [ticket, setTicket] = useState({
    subject: '',
    description: '',
    priority: 'medium',
    category: 'general',
    businessId: ''
  });
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBusinesses = async () => {
      try {
        const response = await API.get('/tickets/businesses');
        setBusinesses(response.data.data.businesses || []);
      } catch (err) {
        console.error('Failed to fetch businesses:', err);
        toast.error('Failed to load businesses');
      }
    };
    fetchBusinesses();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTicket((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!ticket.businessId) {
      setError('Please select a business to submit this ticket to.');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      await API.post('/tickets', ticket);
      toast.success('Ticket created successfully!');
      navigate('/customer/dashboard'); // Redirect to customer dashboard
    } catch (err) {
      console.error('Failed to create ticket:', err);
      setError(err.response?.data?.message || 'Failed to create ticket');
      toast.error('Failed to create ticket');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="new-ticket-container">
        <h1>Create New Ticket</h1>
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={handleSubmit} className="new-ticket-form">
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={ticket.subject}
            onChange={handleChange}
            required
          />
          <textarea
            name="description"
            placeholder="Description"
            value={ticket.description}
            onChange={handleChange}
            required
          ></textarea>
          <select
            name="priority"
            value={ticket.priority}
            onChange={handleChange}
>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
          <select
            name="category"
            value={ticket.category}
            onChange={handleChange}
>
            <option value="general">General</option>
            <option value="technical">Technical</option>
            <option value="billing">Billing</option>
          </select>
          <button type="submit" className="btn btn-primary">
            <FiPlus /> Submit
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default NewTicket;

