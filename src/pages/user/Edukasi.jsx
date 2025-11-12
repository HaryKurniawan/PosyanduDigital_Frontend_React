import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/user/Navbar';
import api from '../../services/api';
import '../../styles/global.css';
import '../../styles/user.css';

const Edukasi = () => {
  const navigate = useNavigate();
  const [articles, setArticles] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  useEffect(() => {
    api.getArticles().then(res => {
      setArticles(res.data);
    });
  }, []);
  
  const filteredArticles = articles.filter(article =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.category.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  return (
    <div className="container">
      <div className="page">
        <div className="header">
          <h1 className="header-title">Edukasi</h1>
          <div className="notif-icon" onClick={() => navigate('/notification')}>
            🔔
            <div className="notif-badge"></div>
          </div>
        </div>
        
        <div style={{ marginBottom: 25 }}>
          <input 
            type="text" 
            className="form-input" 
            placeholder="🔍 Cari artikel..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ marginBottom: 0 }}
          />
        </div>
        
        {filteredArticles.length > 0 ? (
          filteredArticles.map(article => (
            <div key={article.id} className="article-card">
              <div className="article-category">{article.category}</div>
              <h3 className="article-title">{article.title}</h3>
              <p className="article-excerpt">{article.content}</p>
            </div>
          ))
        ) : (
          <div className="card" style={{ textAlign: 'center', padding: 40 }}>
            <div style={{ fontSize: 40, marginBottom: 15 }}>📭</div>
            <p style={{ color: '#999' }}>Tidak ada artikel yang ditemukan</p>
          </div>
        )}
      </div>
      
      <Navbar />
    </div>
  );
};

export default Edukasi;