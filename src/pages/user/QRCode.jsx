import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/global.css';
import '../../styles/user.css';

const QRCode = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    if (!userData) {
      navigate('/login');
      return;
    }
    setUser(userData);
  }, [navigate]);
  
  return (
    <div className="container">
      <div className="page">
        <div className="header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
            <div 
              className="back-button"
              onClick={() => navigate(-1)}
            >
              ←
            </div>
            <h1 className="header-title">QR Code</h1>
          </div>
        </div>
        
        <div className="card" style={{ textAlign: 'center', padding: 40 }}>
          <h3 style={{ marginBottom: 10, fontSize: 18 }}>QR Code Anak</h3>
          <p style={{ color: '#999', fontSize: 14, marginBottom: 30 }}>
            Scan QR code untuk akses cepat data anak
          </p>
          
          <div style={{
            width: '250px',
            height: '250px',
            background: 'linear-gradient(135deg, #e8eaf6 0%, #c5cae9 100%)',
            borderRadius: '25px',
            margin: '0 auto 25px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '120px',
            boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)'
          }}>
            📱
          </div>
          
          <div style={{
            background: '#f5f5f5',
            borderRadius: '15px',
            padding: '20px',
            marginTop: 20
          }}>
            <div style={{ 
              fontSize: 14, 
              fontWeight: 600, 
              color: '#333',
              marginBottom: 8
            }}>
              ID: {user?.id || '001'}
            </div>
            <div style={{ fontSize: 13, color: '#666' }}>
              {user?.name}
            </div>
          </div>
          
          <button 
            className="btn btn-primary" 
            style={{ marginTop: 30, maxWidth: 250, margin: '30px auto 0' }}
            onClick={() => alert('Fitur download QR akan segera hadir!')}
          >
            Download QR Code
          </button>
        </div>
      </div>
    </div>
  );
};

export default QRCode;