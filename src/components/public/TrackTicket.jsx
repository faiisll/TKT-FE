import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Button from '../common/Button';

const TrackTicket = () => {
  const navigate = useNavigate();
  const [ticketNumber, setTicketNumber] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!ticketNumber.trim()) {
      toast.error('Please enter a ticket number');
      return;
    }
    navigate(`/track/${ticketNumber}`);
  };

  return (
    <div className="track-ticket-container">
      <h2>Track Your Ticket</h2>
      <p>Enter your ticket number to check the status of your support request.</p>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-input"
          placeholder="Enter ticket number (e.g., TKT-2024-0001)"
          value={ticketNumber}
          onChange={(e) => setTicketNumber(e.target.value)}
        />
        <Button type="submit">Track Ticket</Button>
      </form>
    </div>
  );
};

export default TrackTicket;
