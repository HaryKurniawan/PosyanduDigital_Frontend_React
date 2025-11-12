import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';
import '../../styles/auth.css';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await api.resetPassword(email);
      setSent(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  
  if (sent) {
    return (
      <div className="auth-page">
        <div className="auth-card" style={{ textAlign: 'center' }}>
          <div className="success-icon">📧</div>
          <h1 className="auth-title">Email Terkirim</h1>
          <p className="auth-subtitle">
            Silakan cek email Anda untuk instruksi reset password
          </p>
          
          <button 
            className="btn btn-primary" 
            onClick={() => navigate('/login')}
            style={{ marginTop: 30 }}
          >
            Kembali ke Login
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">Lupa Password?</h1>
        <p className="auth-subtitle">
          Masukkan email Anda untuk reset password
        </p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input 
              type="email" 
              className="form-input" 
              placeholder="Masukkan email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Mengirim...' : 'Kirim Link Reset'}
          </button>
        </form>
        
        <div className="auth-link">
          <Link to="/login">Kembali ke Login</Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;