import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-container">
      <div className="home-hero">
        <h1>Welcome to Ticketing Support</h1>
        <p>Get help with your issues and track your support requests</p>
        <div className="home-actions">
          <Link to="/create-ticket" className="btn btn-primary">
            Create New Ticket
          </Link>
          <Link to="/track" className="btn btn-secondary">
            Track Ticket
          </Link>
        </div>
      </div>

      <div className="home-info">
        <div className="info-card">
          <h3>Submit a Ticket</h3>
          <p>Fill out our simple form to submit a support request. No registration required.</p>
        </div>
        <div className="info-card">
          <h3>Track Progress</h3>
          <p>Use your ticket number to check the status and view updates in real-time.</p>
        </div>
        <div className="info-card">
          <h3>Get Support</h3>
          <p>Our team will review your ticket and provide updates as we work on your issue.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
