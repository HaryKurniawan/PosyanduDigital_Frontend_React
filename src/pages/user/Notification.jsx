import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import '../../styles/global.css';
import '../../styles/user.css';

const Notification = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  
  useEffect(() => {
    api.getNotifications().then(res => {
      setNotifications(res.data);
    });
  }, []);
  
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
            <h1 className="header-title">Notifikasi</h1>
          </div>
        </div>
        
        {notifications.length > 0 ? (
          notifications.map(notif => (
            <div key={notif.id} className={`notif-item ${!notif.read ? 'unread' : ''}`}>
              <div className="notif-icon-wrapper">🔔</div>
              <div className="notif-content">
                <div className="notif-title">{notif.title}</div>
                <div className="notif-message">{notif.message}</div>
                <div className="notif-time">{notif.time}</div>
              </div>
            </div>
          ))
        ) : (
          <div className="card" style={{ textAlign: 'center', padding: 40 }}>
            <div style={{ fontSize: 40, marginBottom: 15 }}>🔕</div>
            <p style={{ color: '#999' }}>Tidak ada notifikasi</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notification;