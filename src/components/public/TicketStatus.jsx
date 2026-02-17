import { useEffect, useState, useCallback, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ticketsAPI } from '../../services/api';
import Button from '../common/Button';

const COOLDOWN_TIME = 20; // seconds

const TicketStatus = () => {
  const { ticketNumber } = useParams();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [lastRefreshed, setLastRefreshed] = useState(null);
  const [cooldownRemaining, setCooldownRemaining] = useState(0);
  const intervalRef = useRef(null);

  const startCooldown = useCallback(() => {
    setCooldownRemaining(COOLDOWN_TIME);

    intervalRef.current = setInterval(() => {
      setCooldownRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const fetchTicket = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    try {
      const response = await ticketsAPI.getByNumber(ticketNumber);
      setTicket(response.data);
      setError('');
      setLastRefreshed(new Date());
      if (isRefresh) {
        toast.success('Ticket status updated!');
        startCooldown();
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Ticket not found');
      if (!isRefresh) {
        toast.error('Ticket not found');
      } else {
        toast.error('Failed to update ticket status');
      }
    } finally {
      if (isRefresh) {
        setRefreshing(false);
      } else {
        setLoading(false);
      }
    }
  };

  const handleRefresh = () => {
    if (cooldownRemaining > 0) return;
    fetchTicket(true);
  };

  useEffect(() => {
    fetchTicket();
  }, [ticketNumber]);

  const getStatusColor = (status) => {
    const colors = {
      'Open': 'status-open',
      'In Progress': 'status-in-progress',
      'Resolved': 'status-resolved',
      'Closed': 'status-closed',
    };
    return colors[status] || '';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      'Low': 'priority-low',
      'Medium': 'priority-medium',
      'High': 'priority-high',
    };
    return colors[priority] || '';
  };

  if (loading) {
    return <div className="loading">Loading ticket information...</div>;
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>Ticket Not Found</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="ticket-status-container">
      <div className="ticket-status-header">
        <h2>Ticket Details</h2>
        {ticket.status !== 'Closed' && (
          <div className="refresh-wrapper">
            <button
              onClick={handleRefresh}
              disabled={refreshing || cooldownRemaining > 0}
              className="refresh-btn"
            >
              {refreshing ? (
                <>
                  <svg viewBox="0 0 24 24" fill="none" width="16" height="16" className="spinner">
                    <circle cx="12" cy="12" r="10" strokeWidth="2" stroke="currentColor" strokeOpacity="0.25" />
                    <path d="M12 2C17.5228 2 22 6.47715 22 12" strokeWidth="2" strokeLinecap="round" stroke="currentColor" />
                  </svg>
                  Checking...
                </>
              ) : (
                <>
                  <svg viewBox="0 0 24 24" fill="none" width="16" height="16">
                    <path d="M21 2V6H17M3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 10.1844 3.49691 8.48777 4.35419 7.02944" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M21 2L16.5 6.5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Check status
                </>
              )}
            </button>
            {cooldownRemaining > 0 && !refreshing && (
              <div className="refresh-cooldown-text">
                you can refresh after {cooldownRemaining} second{cooldownRemaining !== 1 ? 's' : ''}
              </div>
            )}
          </div>
        )}
      </div>
      {lastRefreshed && (
        <div className="last-refreshed">
          Updated {lastRefreshed.toLocaleTimeString()}
        </div>
      )}
      <div className="ticket-header">
        <h3>{ticket.subject}</h3>
        <div className="ticket-meta">
          <span className={`ticket-number`}>{ticket.ticketNumber}</span>
          <span className={`status ${getStatusColor(ticket.status)}`}>{ticket.status}</span>
          <span className={`priority ${getPriorityColor(ticket.priority)}`}>{ticket.priority} Priority</span>
        </div>
      </div>

      <div className="ticket-info-grid">
        <div className="info-item">
          <span className="info-label">Category:</span>
          <span className="info-value">{ticket.category}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Submitted by:</span>
          <span className="info-value">{ticket.customerName}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Email:</span>
          <span className="info-value">{ticket.customerEmail}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Created:</span>
          <span className="info-value">{new Date(ticket.createdAt).toLocaleString()}</span>
        </div>
      </div>

      <div className="ticket-description">
        <h4>Description</h4>
        <p>{ticket.description}</p>
      </div>

      {ticket.updates && ticket.updates.length > 0 && (
        <div className="ticket-updates">
          <h4>Updates</h4>
          {ticket.updates.map((update, index) => (
            <div key={index} className="update-item">
              <div className="update-header">
                <span className="update-date">{new Date(update.createdAt).toLocaleString()}</span>
                {update.status && (
                  <span className={`status ${getStatusColor(update.status)}`}>{update.status}</span>
                )}
              </div>
              <p className="update-message">{update.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TicketStatus;
