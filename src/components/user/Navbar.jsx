import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import '../../styles/components.css';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const navItems = [
    { path: '/home', icon: '🏠', label: 'Home' },
    { path: '/edukasi', icon: '📚', label: 'Edukasi' },
    { path: '/jadwal', icon: '📅', label: 'Jadwal' },
    { path: '/profil', icon: '👤', label: 'Profil' }
  ];
  
  return (
    <div className="navbar">
      <div className="navbar-container">
        {navItems.slice(0, 2).map(item => (
          <Link 
            key={item.path}
            to={item.path} 
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <div className="nav-icon">{item.icon}</div>
            <div className="nav-label">{item.label}</div>
          </Link>
        ))}
        
        <div className="nav-item qr-center" onClick={() => navigate('/qrcode')}>
          <div className="qr-button">📱</div>
        </div>
        
        {navItems.slice(2).map(item => (
          <Link 
            key={item.path}
            to={item.path} 
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <div className="nav-icon">{item.icon}</div>
            <div className="nav-label">{item.label}</div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Navbar;