import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { ArrowLeft, MessageSquare } from 'lucide-react';

const TicketDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  
  const [ticketData, setTicketData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [comment, setComment] = useState('');
  const [status, setStatus] = useState('');
  const [updateLoading, setUpdateLoading] = useState(false);

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const res = await axios.get(`/api/tickets/${id}`);
        setTicketData(res.data);
        setStatus(res.data.ticket.status);
      } catch (err) {
        setError(err.response?.data?.message || 'Error fetching ticket');
      } finally {
        setLoading(false);
      }
    };
    fetchTicket();
  }, [id]);

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    setStatus(newStatus);
    
    if (user.role === 'admin') {
      try {
        await axios.put(`/api/tickets/${id}`, { status: newStatus });
        const res = await axios.get(`/api/tickets/${id}`);
        setTicketData(res.data);
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!comment) return;
    
    setUpdateLoading(true);
    try {
      await axios.post(`/api/tickets/${id}/updates`, { comment });
      setComment('');
      // Refresh ticket data
      const res = await axios.get(`/api/tickets/${id}`);
      setTicketData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setUpdateLoading(false);
    }
  };

  if (loading) return <div style={{ textAlign: 'center', marginTop: '3rem' }}>Loading ticket...</div>;
  if (error) return <div style={{ color: 'var(--danger)', textAlign: 'center', marginTop: '3rem' }}>{error}</div>;

  const { ticket, updates } = ticketData;

  return (
    <div className="animate-fade-in" style={{ maxWidth: '900px', margin: '0 auto' }}>
      <button 
        onClick={() => navigate(user.role === 'admin' ? '/admin/dashboard' : '/employee/dashboard')}
        className="btn btn-outline" 
        style={{ marginBottom: '2rem', padding: '0.5rem 1rem' }}
      >
        <ArrowLeft size={18} style={{ marginRight: '0.5rem' }} /> Back to Dashboard
      </button>

      <div className="glass-card" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ marginBottom: '0.5rem' }}>{ticket.title}</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
              Ticket ID: #{ticket._id} • Created by: {ticket.createdBy.name} on {new Date(ticket.createdAt).toLocaleString()}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span className={`badge badge-${ticket.priority === 'critical' ? 'critical' : ticket.priority === 'high' ? 'warning' : 'progress'}`}>
              Priority: {ticket.priority}
            </span>
            {user.role === 'admin' ? (
              <select className="form-select" value={status} onChange={handleStatusChange} style={{ width: 'auto', padding: '0.25rem 2rem 0.25rem 1rem' }}>
                <option value="open">Open</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
            ) : (
              <span className={`badge badge-${ticket.status}`}>Status: {ticket.status}</span>
            )}
          </div>
        </div>

        <div style={{ background: 'rgba(15, 23, 42, 0.4)', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
          <h4 style={{ marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Description</h4>
          <p style={{ whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>{ticket.description}</p>
        </div>
      </div>

      <div className="glass-card">
        <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <MessageSquare size={20} /> Updates & Comments
        </h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2rem' }}>
          {updates.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', fontStyle: 'italic' }}>No updates yet.</p>
          ) : (
            updates.map((update) => (
              <div key={update._id} style={{ 
                background: update.updatedBy.role === 'admin' ? 'rgba(59, 130, 246, 0.05)' : 'rgba(255,255,255,0.02)', 
                border: update.updatedBy.role === 'admin' ? '1px solid rgba(59, 130, 246, 0.2)' : '1px solid var(--glass-border)',
                padding: '1rem', 
                borderRadius: '8px',
                marginLeft: update.updatedBy._id === user._id ? '2rem' : '0',
                marginRight: update.updatedBy._id !== user._id ? '2rem' : '0'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                  <strong style={{ color: update.updatedBy.role === 'admin' ? 'var(--accent-blue)' : 'var(--text-primary)' }}>
                    {update.updatedBy.name} {update.updatedBy.role === 'admin' && '(Support)'}
                  </strong>
                  <span style={{ color: 'var(--text-secondary)' }}>{new Date(update.createdAt).toLocaleString()}</span>
                </div>
                <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{update.comment}</p>
              </div>
            ))
          )}
        </div>

        {ticket.status !== 'resolved' && (
          <form onSubmit={handleCommentSubmit} style={{ marginTop: '2rem', borderTop: '1px solid var(--glass-border)', paddingTop: '2rem' }}>
            <div className="form-group">
              <label className="form-label">Add a comment</label>
              <textarea
                className="form-textarea"
                rows="3"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Type your message here..."
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary" disabled={updateLoading}>
              {updateLoading ? 'Posting...' : 'Post Update'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default TicketDetail;
