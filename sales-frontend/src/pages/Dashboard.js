// src/pages/Dashboard.js
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../UserContext';
import './Dashboard.css';
import logo from '../assets/military-logo.png';

function Dashboard() {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  if (!user) return <p style={{ textAlign: 'center', marginTop: '50px', color: '#0ff' }}>الرجاء تسجيل الدخول...</p>;

  return (
    <div className="dashboard-background">
      <div className="dashboard-container">
        <img src={logo} alt="شعار المنظومة" className="logo-dashboard" />
        <h1>مرحباً، {user.username}</h1>
        <h2>أقسام المنظومة</h2>

        <div className="dashboard-menu">
          <button onClick={() => navigate('/add')}>صفحة الإدخال</button>
          <button onClick={() => navigate('/search')}>صفحة البحث</button>

          {/* ✔✔ الإصلاح هنا */}
          <button onClick={() => navigate('/reports')}>صفحة التقرير</button>

          <button onClick={() => navigate('/archive')}>صفحة الأرشيف</button>
          <button onClick={() => navigate('/notifications')}>صفحة التنبيهات</button>
          <button onClick={() => navigate('/forms')}>صفحة النماذج</button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
