import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/user/Navbar';
import '../../styles/global.css';
import '../../styles/user.css';

const Home = () => {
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
  
  const menuItems = [
    { icon: '📊', label: 'Grafik Pertumbuhan', path: '/beranda' },
    { icon: '📝', label: 'Isi Kuisioner', path: '/beranda' },
    { icon: '💉', label: 'Jadwal Imunisasi', path: '/jadwal' },
    { icon: '📚', label: 'Edukasi', path: '/edukasi' }
  ];
  
  return (
    <div className="container">
      <div className="page">
        <div className="header">
          <h1 className="header-title">Home</h1>
          <div className="notif-icon" onClick={() => navigate('/notification')}>
            🔔
            <div className="notif-badge"></div>
          </div>
        </div>
        
        <div className="card">
          <h3 style={{ marginBottom: 15, fontSize: 18 }}>
            Selamat Datang, {user?.name}! 👋
          </h3>
          <p style={{ color: '#666', lineHeight: 1.7, fontSize: 14 }}>
            Pantau kesehatan dan perkembangan anak Anda dengan mudah melalui aplikasi ini. 
            Kami siap membantu perjalanan tumbuh kembang buah hati Anda.
          </p>
        </div>
        
        <div className="section-title">Menu Cepat</div>
        
        <div className="menu-grid">
          {menuItems.map((item, index) => (
            <div 
              key={index}
              className="menu-card"
              onClick={() => navigate(item.path)}
            >
              <div className="menu-icon">{item.icon}</div>
              <div className="menu-label">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
      
      <Navbar />
    </div>
  );
};

export default Home;