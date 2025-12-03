// src/pages/monthlyReports/components/ReportNavigation.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./ReportNavigation.css";

export default function ReportNavigation({ currentPage, totalPages }) {
  const navigate = useNavigate();

  const goNext = () => {
    if (currentPage < totalPages) {
      navigate(`/monthly-reports/main/page${currentPage + 1}`);
    }
  };

  const goPrev = () => {
    if (currentPage > 1) {
      navigate(`/monthly-reports/main/page${currentPage - 1}`);
    }
  };

  return (
    <div className="nav-container">
      {currentPage > 1 && (
        <button className="nav-btn prev" onClick={goPrev}>
          ⬅ السابق
        </button>
      )}

      {currentPage < totalPages && (
        <button className="nav-btn next" onClick={goNext}>
          التالي ➡
        </button>
      )}
    </div>
  );
}
