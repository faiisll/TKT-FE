import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ticketsAPI } from '../services/api';
import { getUser, clearAuth } from '../services/auth';
import Input from '../components/common/Input';
import TextArea from '../components/common/TextArea';
import Select from '../components/common/Select';
import Button from '../components/common/Button';

const TicketDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = getUser();
  const [ticket, setTicket] = useState(null);
  const [updates, setUpdates] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [newUpdate, setNewUpdate] = useState({ message: '', status: '' });
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({ status: '', priority: '', assignedTo: '' });

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchTicketData();
  }, [id]);

  const fetchTicketData = async () => {
    setLoading(true);
    try {
      const [ticketRes, updatesRes, techRes] = await Promise.all([
        ticketsAPI.getById(id),
        ticketsAPI.getUpdates(id),
        ticketsAPI.getTechnicians(),
      ]);
      setTicket(ticketRes.data);
      setUpdates(updatesRes.data);
      setTechnicians(techRes.data);
      setEditData({
        status: ticketRes.data.status,
        priority: ticketRes.data.priority,
        assignedTo: ticketRes.data.assignedTo || '',
      });
    } catch (error) {
      toast.error('Failed to fetch ticket details');
      if (error.response?.status === 401) {
        clearAuth();
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddUpdate = async (e) => {
    e.preventDefault();
    if (!newUpdate.message.trim()) {
      toast.error('Please enter a message');
      return;
    }

    setUpdateLoading(true);
    try {
      await ticketsAPI.addUpdate(id, newUpdate.message, newUpdate.status);
      toast.success('Update added');
      setNewUpdate({ message: '', status: '' });
      fetchTicketData();
    } catch (error) {
      toast.error('Failed to add update');
    } finally {
      setUpdateLoading(false);
    }
  };

  const handleUpdateTicket = async () => {
    try {
      await ticketsAPI.update(id, editData);
      toast.success('Ticket updated');
      setEditMode(false);
      fetchTicketData();
    } catch (error) {
      toast.error('Failed to update ticket');
    }
  };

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
    return <div className="loading">Loading ticket...</div>;
  }

  return (
    <div className="ticket-detail-page">
      <button onClick={() => navigate('/dashboard')} className="btn btn-secondary btn-back">
        ← Back to Dashboard
      </button>

      <div className="ticket-detail-header">
        <div>
          <h1>{ticket.subject}</h1>
          <p className="ticket-number">{ticket.ticketNumber}</p>
        </div>
        <Button onClick={() => setEditMode(!editMode)} variant={editMode ? 'secondary' : 'primary'}>
          {editMode ? 'Cancel Edit' : 'Edit Ticket'}
        </Button>
      </div>

      {editMode && (
        <div className="edit-ticket-panel">
          <h3>Edit Ticket</h3>
          <div className="edit-form">
            <Select
              label="Status"
              value={editData.status}
              onChange={(e) => setEditData({ ...editData, status: e.target.value })}
            >
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
              <option value="Closed">Closed</option>
            </Select>

            <Select
              label="Priority"
              value={editData.priority}
              onChange={(e) => setEditData({ ...editData, priority: e.target.value })}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </Select>

            <Select
              label="Assign To"
              value={editData.assignedTo}
              onChange={(e) => setEditData({ ...editData, assignedTo: e.target.value })}
            >
              <option value="">Unassigned</option>
              {technicians.map((tech) => (
                <option key={tech.id} value={tech.id}>
                  {tech.name}
                </option>
              ))}
            </Select>

            <div className="edit-actions">
              <Button onClick={handleUpdateTicket}>Save Changes</Button>
              <Button onClick={() => setEditMode(false)} variant="secondary">Cancel</Button>
            </div>
          </div>
        </div>
      )}

      <div className="ticket-info-grid">
        <div className="info-item">
          <span className="info-label">Status:</span>
          <span className={`status ${getStatusColor(ticket.status)}`}>{ticket.status}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Priority:</span>
          <span className={`priority ${getPriorityColor(ticket.priority)}`}>{ticket.priority}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Category:</span>
          <span className="info-value">{ticket.category}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Customer:</span>
          <span className="info-value">{ticket.customerName} ({ticket.customerEmail})</span>
        </div>
        <div className="info-item">
          <span className="info-label">Created:</span>
          <span className="info-value">{new Date(ticket.createdAt).toLocaleString()}</span>
        </div>
      </div>

      <div className="ticket-description">
        <h3>Description</h3>
        <p>{ticket.description}</p>
      </div>

      <div className="ticket-updates-section">
        <h3>Updates & Notes</h3>
        {updates.length === 0 ? (
          <p className="empty-updates">No updates yet</p>
        ) : (
          <div className="updates-list">
            {updates.map((update) => (
              <div key={update.id} className="update-item">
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

        <form onSubmit={handleAddUpdate} className="add-update-form">
          <h4>Add Update</h4>
          <TextArea
            value={newUpdate.message}
            onChange={(e) => setNewUpdate({ ...newUpdate, message: e.target.value })}
            placeholder="Enter your update or note..."
          />
          <Select
            label="Update Status (optional)"
            value={newUpdate.status}
            onChange={(e) => setNewUpdate({ ...newUpdate, status: e.target.value })}
          >
            <option value="">Keep current status</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Closed">Closed</option>
          </Select>
          <Button type="submit" isLoading={updateLoading}>
            Add Update
          </Button>
        </form>
      </div>
    </div>
  );
};

export default TicketDetail;
