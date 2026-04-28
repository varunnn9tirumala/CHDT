const Footer = () => {
  return (
    <footer style={{ background: 'var(--bg-secondary)', padding: '3rem 2rem 1.5rem', marginTop: 'auto', borderTop: '1px solid var(--glass-border)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '2rem' }}>
        <div style={{ flex: '1 1 300px' }}>
          <h3 className="text-gradient" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>SynkDesk</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            Smart Corporate Helpdesk Ticketing System. Empowering IT teams to resolve issues faster and keep your workforce productive.
          </p>
        </div>
        
        <div>
          <h4 style={{ marginBottom: '1rem' }}>Product</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><a href="#" style={{ color: 'var(--text-secondary)' }}>Features</a></li>
            <li><a href="#" style={{ color: 'var(--text-secondary)' }}>Pricing</a></li>
            <li><a href="#" style={{ color: 'var(--text-secondary)' }}>Security</a></li>
          </ul>
        </div>
        
        <div>
          <h4 style={{ marginBottom: '1rem' }}>Support</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><a href="#" style={{ color: 'var(--text-secondary)' }}>Contact Us</a></li>
            <li><a href="#" style={{ color: 'var(--text-secondary)' }}>Documentation</a></li>
            <li><a href="#" style={{ color: 'var(--text-secondary)' }}>System Status</a></li>
          </ul>
        </div>
      </div>
      
      <div style={{ textAlign: 'center', marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
        &copy; {new Date().getFullYear()} SynkDesk. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
