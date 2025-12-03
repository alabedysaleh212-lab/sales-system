// src/pages/MonthlyReportsDashboard.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function MonthlyReportsDashboard() {
  const navigate = useNavigate();

  const [branches, setBranches] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    // جلب الفروع من السيرفر
    fetch("/api/branches")
      .then((res) => res.json())
      .then((data) => setBranches(data.branches || []))
      .catch((err) => console.error(err));
  }, []);

  const handleOpenBranchReport = () => {
    if (!selectedBranch || !month || !year) {
      alert("الرجاء اختيار الفرع والشهر والسنة");
      return;
    }

    navigate(`/monthly-reports/branch/${selectedBranch}?month=${month}&year=${year}`);
  };

  const months = [
    "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
    "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"
  ];

  return (
    <div dir="rtl" style={{ padding: "30px", maxWidth: "900px", margin: "auto" }}>
      <h2 style={{ textAlign: "center", marginBottom: "25px" }}>
        إدارة الترجيعات الشهرية
      </h2>

      {/* قسم ترجيعات الجهاز */}
      <div 
        style={{
          border: "1px solid #ccc",
          borderRadius: "10px",
          padding: "20px",
          marginBottom: "25px",
          background: "#f4f8ff"
        }}
      >
        <h3 style={{ marginBottom: "15px" }}>ترجيعات الجهاز الرئيسية</h3>
        <p style={{ color: "#555", marginBottom: "10px" }}>
          نموذج الترجيع الخاص بالجهاز بالكامل (القوة العمومية – الأسلحة – الآليات – الموظفين...)
        </p>

        <button
          style={{
            background: "#004b8d",
            color: "#fff",
            padding: "10px 18px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px"
          }}
          onClick={() => navigate("/monthly-reports/main")}
        >
          فتح ترجيعات الجهاز
        </button>
      </div>

      {/* ترجيعات الفروع */}
      <div
        style={{
          border: "1px solid #ccc",
          borderRadius: "10px",
          padding: "20px",
          background: "#f7fff4"
        }}
      >
        <h3 style={{ marginBottom: "15px" }}>ترجيعات الفروع الشهرية</h3>

        <div style={{ marginBottom: "10px" }}>
          <label>اختيار الفرع:</label>
          <select
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
              borderRadius: "8px",
              border: "1px solid #aaa"
            }}
          >
            <option value="">-- اختر الفرع --</option>
            {branches.map((b) => (
              <option key={b.id} value={b.code}>
                {b.name_ar}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <div style={{ flex: 1 }}>
            <label>الشهر:</label>
            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                marginTop: "5px",
                borderRadius: "8px",
                border: "1px solid #aaa"
              }}
            >
              <option value="">-- اختر الشهر --</option>
              {months.map((m, index) => (
                <option key={index} value={index + 1}>{m}</option>
              ))}
            </select>
          </div>

          <div style={{ width: "120px" }}>
            <label>السنة:</label>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              style={{
                width: "100%",
                padding: "10px",
                marginTop: "5px",
                borderRadius: "8px",
                border: "1px solid #aaa"
              }}
            />
          </div>
        </div>

        <button
          style={{
            background: "#008542",
            color: "#fff",
            padding: "10px 18px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
            width: "100%",
            marginTop: "18px"
          }}
          onClick={handleOpenBranchReport}
        >
          فتح ترجيع الفرع المختار
        </button>
      </div>
    </div>
  );
}

export default MonthlyReportsDashboard;
