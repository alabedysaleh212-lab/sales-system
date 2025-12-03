// src/components/SuccessModal.jsx
import React from "react";
import "./SuccessModal.css";

export default function SuccessModal({ message, onClose }) {
  return (
    <div className="success-overlay">
      <div className="success-box">
        <div className="success-icon">✔</div>
        <p className="success-message">{message}</p>
        <button className="success-close" onClick={onClose}>إغلاق</button>
      </div>
    </div>
  );
}
