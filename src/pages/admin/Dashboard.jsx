import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import mockData from '../../services/mockData';
import '../../styles/global.css';
import '../../styles/admin.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(null);
  const [customers, setCustomers] = useState([]);
  
  useEffect(() => {
    const adminData = JSON.parse(localStorage.getItem('admin'));
    if (!adminData) {
      navigate('/admin/login');
      return;
    }
    setAdmin(adminData);
    
    api.getCustomers().then(res => {
      setCustomers(res.data);
    });
  }, [navigate]);
  
  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('admin');
    navigate('/admin/login');
  };
  
  return (
    <div className="admin-page">
      <div className="admin-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 className="admin-title">Dashboard Admin</h1>
            <p className="admin-subtitle">Selamat datang, {admin?.name}</p>
          </div>
          <button 
            className="btn-small" 
            style={{ background: '#f44336', color: 'white', padding: '10px 20px' }} 
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{mockData.users.length}</div>
          <div className="stat-label">Total User</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">{mockData.childrenData.length}</div>
          <div className="stat-label">Data Anak</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">{mockData.schedules.length}</div>
          <div className="stat-label">Jadwal Aktif</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">{mockData.articles.length}</div>
          <div className="stat-label">Artikel</div>
        </div>
      </div>
      
      <div className="table-container">
        <h3 style={{ marginBottom: 20, fontSize: 18, fontWeight: 700 }}>Data Kuisioner</h3>
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nama Customer</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(customer => (
              <tr key={customer.id}>
                <td>{customer.id}</td>
                <td>{customer.name}</td>
                <td>
                  <span className="status-badge" style={{ 
                    background: customer.status === 'Selesai' ? '#e8f5e9' : '#fff3e0',
                    color: customer.status === 'Selesai' ? '#4caf50' : '#ff9800'
                  }}>
                    {customer.status}
                  </span>
                </td>
                <td>
                  <button className="btn-small btn-detail">Detail</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;