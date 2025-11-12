import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import '../../styles/auth.css';

const FillData = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    childName: '',
    birthDate: '',
    gender: '',
    weight: '',
    height: ''
  });
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const tempUser = JSON.parse(localStorage.getItem('tempUser'));
    
    try {
      await api.saveChildData(tempUser.id, formData);
      
      // Auto login setelah isi data
      localStorage.setItem('token', 'mock-token-' + tempUser.id);
      localStorage.setItem('user', JSON.stringify(tempUser));
      localStorage.removeItem('tempUser');
      
      navigate('/home');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">Data Anak</h1>
        <p className="auth-subtitle">Lengkapi data kesehatan anak Anda</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Nama Anak</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="Masukkan nama anak"
              value={formData.childName}
              onChange={(e) => setFormData({...formData, childName: e.target.value})}
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Tanggal Lahir</label>
            <input 
              type="date" 
              className="form-input"
              value={formData.birthDate}
              onChange={(e) => setFormData({...formData, birthDate: e.target.value})}
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Jenis Kelamin</label>
            <select 
              className="form-input"
              value={formData.gender}
              onChange={(e) => setFormData({...formData, gender: e.target.value})}
              required
            >
              <option value="">Pilih jenis kelamin</option>
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
          </div>
          
          <div className="form-group">
            <label className="form-label">Berat Badan (kg)</label>
            <input 
              type="number" 
              step="0.1"
              className="form-input" 
              placeholder="Contoh: 18"
              value={formData.weight}
              onChange={(e) => setFormData({...formData, weight: e.target.value})}
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Tinggi Badan (cm)</label>
            <input 
              type="number" 
              className="form-input" 
              placeholder="Contoh: 95"
              value={formData.height}
              onChange={(e) => setFormData({...formData, height: e.target.value})}
              required
            />
          </div>
          
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Menyimpan...' : 'Simpan Data'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default FillData;