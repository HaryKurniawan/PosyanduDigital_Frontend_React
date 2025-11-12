import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/auth.css';

const RegisterSuccess = () => {
  const navigate = useNavigate();
  
  return (
    <div className="auth-page">
      <div className="auth-card" style={{ textAlign: 'center' }}>
        <div className="success-icon">✓</div>
        <h1 className="auth-title">Registrasi Berhasil!</h1>
        <p className="auth-subtitle">
          Akun Anda telah berhasil dibuat.<br/>
          Silakan lengkapi data anak Anda.
        </p>
        
        <button 
          className="btn btn-primary" 
          onClick={() => navigate('/fill-data')}
          style={{ marginTop: 30 }}
        >
          Isi Data Anak
        </button>
      </div>
    </div>
  );
};

export default RegisterSuccess;