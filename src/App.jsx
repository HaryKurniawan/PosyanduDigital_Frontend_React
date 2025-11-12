import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import RegisterSuccess from './pages/auth/RegisterSuccess';
import ForgotPassword from './pages/auth/ForgotPassword';
import FillData from './pages/auth/FillData';

// User Pages
import Home from './pages/user/Home';
import Edukasi from './pages/user/Edukasi';
import Jadwal from './pages/user/Jadwal';
import Profil from './pages/user/Profil';
import Notification from './pages/user/Notification';
import QRCode from './pages/user/QRCode';

// Admin Pages
import LoginAdmin from './pages/admin/LoginAdmin';
import Dashboard from './pages/admin/Dashboard';

// Import all styles
import './styles/global.css';
import './styles/auth.css';
import './styles/user.css';
import './styles/admin.css';
import './styles/components.css';

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Auth Routes */}
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/register-success" element={<RegisterSuccess />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/fill-data" element={<FillData />} />
        
        {/* User Routes */}
        <Route path="/home" element={<Home />} />
        <Route path="/edukasi" element={<Edukasi />} />
        <Route path="/jadwal" element={<Jadwal />} />
        <Route path="/profil" element={<Profil />} />
        <Route path="/notification" element={<Notification />} />
        <Route path="/qrcode" element={<QRCode />} />
        
        {/* Admin Routes */}
        <Route path="/admin/login" element={<LoginAdmin />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
};

export default App;