import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, BarChart3, Database } from 'lucide-react';

const Landing = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section style={{ textAlign: 'center', padding: '6rem 2rem', position: 'relative' }}>
        <div style={{ position: 'absolute', top: '-100px', left: '50%', transform: 'translateX(-50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(15,23,42,0) 70%)', zIndex: -1 }}></div>
        <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem', fontWeight: 800 }}>
          Smart Corporate <br/>
          <span className="text-gradient">Helpdesk Ticketing</span> System
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
          Streamline your IT support, manage requests efficiently, and resolve issues faster with our premium enterprise solution.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/register" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>Get Started Now</Link>
          <Link to="/login" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>Employee Login</Link>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '4rem 2rem' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem' }}>Enterprise-Grade Features</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          
          <div className="glass-card">
            <ShieldCheck size={40} color="var(--accent-blue)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Secure JWT Auth</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Role-based access control with robust JSON Web Token authentication and bcrypt hashing.</p>
          </div>

          <div className="glass-card">
            <Zap size={40} color="var(--warning)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Real-time Tracking</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Track ticket progress in real-time from open to resolution with instant status updates.</p>
          </div>

          <div className="glass-card">
            <BarChart3 size={40} color="var(--accent-purple)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Admin Dashboard</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Powerful oversight with priority filtering, assignment controls, and ticket analytics.</p>
          </div>

          <div className="glass-card">
            <Database size={40} color="var(--success)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>MongoDB Cloud</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Scalable NoSQL database architecture built on Mongoose models for maximum flexibility.</p>
          </div>

        </div>
      </section>

      {/* Workflow Section */}
      <section style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>How It Works</h2>
        <div className="glass-card" style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ padding: '1rem' }}>
            <div style={{ background: 'var(--accent-blue)', color: '#fff', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', fontWeight: 'bold' }}>1</div>
            <h4>Submit Ticket</h4>
          </div>
          <div style={{ color: 'var(--text-secondary)' }}>→</div>
          <div style={{ padding: '1rem' }}>
            <div style={{ background: 'var(--warning)', color: '#fff', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', fontWeight: 'bold' }}>2</div>
            <h4>Admin Review</h4>
          </div>
          <div style={{ color: 'var(--text-secondary)' }}>→</div>
          <div style={{ padding: '1rem' }}>
            <div style={{ background: 'var(--accent-purple)', color: '#fff', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', fontWeight: 'bold' }}>3</div>
            <h4>Assigned</h4>
          </div>
          <div style={{ color: 'var(--text-secondary)' }}>→</div>
          <div style={{ padding: '1rem' }}>
            <div style={{ background: 'var(--success)', color: '#fff', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', fontWeight: 'bold' }}>4</div>
            <h4>Resolved</h4>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
