import React from "react";
import { useNavigate } from "react-router-dom";
import "./MainReport.css";

export default function MainReportPage1() {
  const navigate = useNavigate();

  return (
    <div className="report-container">

      {/* ====== HEADER ====== */}
      <div className="report-header">
        <h2>🔵 الترجيعات الشهرية — الصفحة 1</h2>
        <button className="btn-back" onClick={() => navigate("/reports")}>
          ⬅ رجوع
        </button>
      </div>

      {/* ====== SECTION 1 — قوة الجهاز ====== */}
      <div className="section-box">
        <h3>أولاً: قوة الجهاز</h3>

        <div className="grid-4">
          <div className="input-group">
            <label>الإجمالي العام للقوة</label>
            <input type="number" />
          </div>

          <div className="input-group">
            <label>الضباط</label>
            <input type="number" />
          </div>

          <div className="input-group">
            <label>ضباط صف</label>
            <input type="number" />
          </div>

          <div className="input-group">
            <label>جنود</label>
            <input type="number" />
          </div>
        </div>
      </div>

      {/* ====== SECTION 2 — الملحقين ====== */}
      <div className="section-box">
        <h3>ثانياً: الملحقين بالجهاز</h3>

        <div className="grid-3">
          <div className="input-group">
            <label>ضباط</label>
            <input type="number" />
          </div>

          <div className="input-group">
            <label>ضباط صف</label>
            <input type="number" />
          </div>

          <div className="input-group">
            <label>جنود</label>
            <input type="number" />
          </div>
        </div>
      </div>

      {/* ===== NEXT PAGE BUTTON ===== */}
      <div className="bottom-bar">
        <button
          className="btn-next"
          onClick={() => navigate("/monthly-reports/main/page2")}
        >
          التالي ➡
        </button>
      </div>

    </div>
  );
}
