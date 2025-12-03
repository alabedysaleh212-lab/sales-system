import React from "react";
import { useNavigate } from "react-router-dom";
import "./ReportsPage.css";

function ReportsPage() {
  const navigate = useNavigate();

  return (
    <>
      {/* خلفية الصفحة */}
      <div className="reports-background"></div>

      <div className="reports-page">

        {/* زر الرجوع */}
        <div className="top-bar">
          <button className="btn-back" onClick={() => navigate("/dashboard")}>
            ⬅ رجوع
          </button>
        </div>

        <h1 className="page-title">📊 صفحة التقارير</h1>
        <p className="page-subtitle">اختر نوع التقرير الذي ترغب في إنشائه</p>

        <div className="reports-menu">

          {/* الأزرار القديمة */}
          <button className="report-box">📄 تقرير الندب</button>
          <button className="report-box">➕ تقرير الإضافة داخل المنظومة</button>
          <button className="report-box">📝 طلبات التسوية</button>

          {/* زر الترجيعات الشهرية الرئيسية */}
          <button
            className="report-box"
            onClick={() => navigate("/monthly-reports/main")}
          >
            📘 ترجيعات الجهاز الرئيسية
          </button>

          {/* زر ترجيعات الفروع */}
          <button
            className="report-box"
            onClick={() => navigate("/monthly-reports")}
          >
            🏢 ترجيعات الفروع الشهرية
          </button>
        </div>

      </div>
    </>
  );
}

export default ReportsPage;
