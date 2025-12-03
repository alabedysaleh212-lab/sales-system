// src/pages/monthlyReports/ReportPage3.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./reportStyles.css";

export default function ReportPage3() {
  const navigate = useNavigate();

  return (
    <div className="report-page">

      {/* الخط الأزرق العلوي */}
      <div className="blue-header-line" />

      {/* عنوان الصفحة */}
      <div className="changes-header">
        <h2 className="changes-main-title">بيان المتغيرات</h2>
        <h3 className="changes-subtitle">أولاً / التعيين</h3>
      </div>

      {/* مربعات: ضباط / ضباط صف / أفراد / موظفين */}
      <div className="appointments-box">
        <div className="appointments-row">
          <label>ضباط :</label>
          <input type="text" className="appointments-input" />
        </div>
        <div className="appointments-row">
          <label>ضباط صف :</label>
          <input type="text" className="appointments-input" />
        </div>
        <div className="appointments-row">
          <label>أفراد :</label>
          <input type="text" className="appointments-input" />
        </div>
        <div className="appointments-row">
          <label>موظفين :</label>
          <input type="text" className="appointments-input" />
        </div>
      </div>

      {/* ================= 1 / الضباط ================= */}
      <div className="table-section">
        <div className="section-title-row">
          <span>1/ الضباط :</span>
        </div>

        <table className="report-table">
          <thead>
            <tr>
              <th>الرتبة</th>
              <th>ملازم أول</th>
              <th>ملازم</th>
              <th>المجموع</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="col-label">العدد</td>
              <td><input type="number" className="cell-input" /></td>
              <td><input type="number" className="cell-input" /></td>
              <td><input type="number" className="cell-input" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* ================= 2 / ضباط الصف والأفراد ================= */}
      <div className="table-section">
        <div className="section-title-row">
          <span>2/ ضباط الصف والأفراد :</span>
        </div>

        <table className="report-table">
          <thead>
            <tr>
              <th>الرتبة</th>
              <th>رئيس عرفاء</th>
              <th>عريف شرطي</th>
              <th>نائب عريف شرطي</th>
              <th>المجموع</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="col-label">العدد</td>
              <td><input type="number" className="cell-input" /></td>
              <td><input type="number" className="cell-input" /></td>
              <td><input type="number" className="cell-input" /></td>
              <td><input type="number" className="cell-input" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* ================= 3 / الموظفين ================= */}
      <div className="table-section">
        <div className="section-title-row">
          <span>3/ الموظفين :</span>
        </div>

        <table className="report-table">
          <thead>
            <tr>
              <th>الدرجة</th>
              <th>1/ د</th>
              <th>2/ د</th>
              <th>3/ د</th>
              <th>4/ د</th>
              <th>5/ د</th>
              <th>6/ د</th>
              <th>7/ د</th>
              <th>المجموع</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="col-label">العدد</td>
              <td><input type="number" className="cell-input" /></td>
              <td><input type="number" className="cell-input" /></td>
              <td><input type="number" className="cell-input" /></td>
              <td><input type="number" className="cell-input" /></td>
              <td><input type="number" className="cell-input" /></td>
              <td><input type="number" className="cell-input" /></td>
              <td><input type="number" className="cell-input" /></td>
              <td><input type="number" className="cell-input" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* أزرار التنقل بين الصفحات */}
      <div className="nav-buttons">
        <button
          className="btn-secondary"
          onClick={() => navigate("/monthly-reports/main/page2")}
        >
          ⬅ الصفحة السابقة
        </button>

        <button
          className="btn-primary"
          onClick={() => navigate("/monthly-reports/main/page4")}
        >
          التالي ➡
        </button>
      </div>
    </div>
  );
}
