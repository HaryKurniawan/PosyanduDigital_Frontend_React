import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/user/Navbar';
import '../../styles/global.css';
import '../../styles/user.css';

const Profil = () => {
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
  
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };
  
  const menuItems = [
    { icon: '👶', label: 'Data Anak' },
    { icon: '⚙️', label: 'Pengaturan' },
    { icon: '🔔', label: 'Notifikasi' },
    { icon: '❓', label: 'Bantuan' },
    { icon: 'ℹ️', label: 'Tentang Aplikasi' }
  ];
  
  return (
    <div className="container">
      <div className="page">
        <div className="profile-header">
          <div className="profile-avatar">👤</div>
          <div className="profile-name">{user?.name}</div>
          <div className="profile-email">{user?.email}</div>
        </div>
        
        <div className="profile-menu">
          {menuItems.map((item, index) => (
            <div key={index} className="menu-item">
              <div className="menu-item-icon">{item.icon}</div>
              <div className="menu-item-text">{item.label}</div>
              <div className="menu-item-arrow">›</div>
            </div>
          ))}
        </div>
        
        <button className="btn btn-logout" onClick={handleLogout}>
          Keluar
        </button>
      </div>
      
      <Navbar />
    </div>
  );
};

export default Profil;