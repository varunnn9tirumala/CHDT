import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Ticket, LogOut, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar glass-panel" style={{ borderTop: 'none', borderLeft: 'none', borderRight: 'none', borderRadius: 0, padding: '1rem 2rem' }}>
      <Link to="/" className="navbar-brand">
        <Ticket size={28} className="text-gradient" color="#3b82f6" />
        <span className="text-gradient">SynkDesk</span>
      </Link>
      <div className="nav-links">
        {user ? (
          <>
            <Link to={user.role === 'admin' ? '/admin/dashboard' : '/employee/dashboard'} className="btn btn-outline">
              Dashboard
            </Link>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
              <User size={18} />
              <span>{user.name} ({user.role})</span>
            </div>
            <button onClick={handleLogout} className="btn btn-outline" style={{ border: 'none', padding: '0.5rem' }} title="Logout">
              <LogOut size={20} color="var(--danger)" />
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline">Login</Link>
            <Link to="/register" className="btn btn-primary">Get Started</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
