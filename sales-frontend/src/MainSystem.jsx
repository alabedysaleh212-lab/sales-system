// src/MainSystem.js (النسخة النهائية والاحترافية)
import React from "react";
import { useNavigate } from "react-router-dom";
import "./styles/MainSystem.css"; // سنقوم بتحديث ملف التنسيق

function MainSystem() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // لاحقًا يمكننا إضافة مسح لبيانات الدخول المحفوظة
    navigate("/login");
  };

  return (
    <div className="main-dashboard">
      <header className="dashboard-header">
        <h1>منظومة بيانات القوة العمومية</h1>
        <button className="logout-button" onClick={handleLogout}>تسجيل الخروج</button>
      </header>
      <main className="dashboard-content">
        <div className="card-container">
          {/* بطاقة إدخال البيانات */}
          <div className="card" onClick={() => navigate("/data-entry")}>
            <span className="card-icon">📝</span>
            <h2>إدخال البيانات</h2>
            <p>إضافة سجلات جديدة للأفراد في المنظومة.</p>
          </div>

          {/* بطاقة البحث */}
          <div className="card" onClick={() => navigate("/search")}>
            <span className="card-icon">🔍</span>
            <h2>البحث في السجلات</h2>
            <p>استعراض وبحث جميع البيانات المحفوظة.</p>
          </div>

          {/* بطاقة التقارير */}
          <div className="card" onClick={() => alert("📊 قسم التقارير قيد التطوير")}>
            <span className="card-icon">📊</span>
            <h2>التقارير</h2>
            <p>عرض إحصائيات وتقارير عامة عن المنظومة.</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default MainSystem;