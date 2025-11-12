import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/user/Navbar';
import api from '../../services/api';
import '../../styles/global.css';
import '../../styles/user.css';

const Jadwal = () => {
  const navigate = useNavigate();
  const [schedules, setSchedules] = useState([]);
  const [filter, setFilter] = useState('all');
  
  useEffect(() => {
    api.getSchedules().then(res => {
      setSchedules(res.data);
    });
  }, []);
  
  const filteredSchedules = filter === 'all' 
    ? schedules 
    : schedules.filter(s => s.status === filter);
  
  return (
    <div className="container">
      <div className="page">
        <div className="header">
          <h1 className="header-title">Jadwal</h1>
          <div className="notif-icon" onClick={() => navigate('/notification')}>
            🔔
            <div className="notif-badge"></div>
          </div>
        </div>
        
        <div className="tabs" style={{ marginBottom: 25 }}>
          <button 
            className={`tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Semua
          </button>
          <button 
            className={`tab ${filter === 'upcoming' ? 'active' : ''}`}
            onClick={() => setFilter('upcoming')}
          >
            Mendatang
          </button>
          <button 
            className={`tab ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Selesai
          </button>
        </div>
        
        {filteredSchedules.length > 0 ? (
          filteredSchedules.map(schedule => {
            const date = new Date(schedule.date);
            return (
              <div key={schedule.id} className="schedule-item">
                <div className="schedule-date">
                  <div className="schedule-day">{date.getDate()}</div>
                  <div className="schedule-month">
                    {date.toLocaleDateString('id-ID', { month: 'short' })}
                  </div>
                </div>
                <div className="schedule-info">
                  <div className="schedule-name">{schedule.name}</div>
                  <div className="schedule-time">
                    ⏰ {schedule.time} • {schedule.type}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="card" style={{ textAlign: 'center', padding: 40 }}>
            <div style={{ fontSize: 40, marginBottom: 15 }}>📅</div>
            <p style={{ color: '#999' }}>Tidak ada jadwal</p>
          </div>
        )}
      </div>
      
      <Navbar />
    </div>
  );
};

export default Jadwal;