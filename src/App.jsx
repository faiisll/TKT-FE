import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Home from './pages/Home';
import CreateTicket from './pages/CreateTicket';
import Track from './pages/Track';
import TicketStatusPage from './pages/TicketStatusPage';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import TicketDetail from './pages/TicketDetail';
import { getUser, isAuthenticated } from './services/auth';

function Navbar() {
  const location = useLocation();
  const user = getUser();
  const isAuthPage = location.pathname === '/login' || location.pathname.startsWith('/dashboard') || location.pathname.startsWith('/ticket/');

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          Ticketing System
        </Link>
        <div className="nav-links">
          {!isAuthPage ? (
            <>
              <Link to="/create-ticket" className="nav-link">Create Ticket</Link>
              <Link to="/track" className="nav-link">Track Ticket</Link>
              {isAuthenticated() ? (
                <Link to="/dashboard" className="nav-link">Dashboard</Link>
              ) : (
                <Link to="/login" className="nav-link">Admin Login</Link>
              )}
            </>
          ) : (
            <Link to="/" className="nav-link">Back to Home</Link>
          )}
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create-ticket" element={<CreateTicket />} />
            <Route path="/track" element={<Track />} />
            <Route path="/track/:ticketNumber" element={<TicketStatusPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/ticket/:id" element={<TicketDetail />} />
          </Routes>
        </main>
        <ToastContainer position="top-right" autoClose={3000} />
      </div>
    </Router>
  );
}

export default App;
