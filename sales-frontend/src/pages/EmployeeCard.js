import React from "react";
import "./EmployeeCard.css";
import QRCode from "react-qr-code";

function EmployeeCard({ data, onClose }) {
  // بيانات QR: نضمّ أكثر الحقول الأساسية
  const qrText = `الاسم: ${data.full_name || data.fullName || ""}\nالرقم الوطني: ${data.national_id || data.nationalId || ""}\nالرتبة: ${data.rank_title || data.rank || ""}\nالفرع: ${data.branch || ""}\nتاريخ الميلاد: ${data.birth_date || data.birthDate || ""}`;

  const photoSrc = data.photoUrl || (data.photo && (data.photo.startsWith("http") ? data.photo : `http://localhost:5000/uploads/${data.photo}`)) || null;

  return (
    <div className="employee-card-overlay">
      <div className="employee-card">
        <button className="close-btn" onClick={onClose}>✖</button>

        <div className="card-header">
          {photoSrc ? <img src={photoSrc} alt="profile" className="card-photo" /> : <div className="no-photo-card">لا توجد صورة</div>}

          <div className="card-info">
            <h2>{data.full_name || data.fullName}</h2>
            <p><strong>الرقم الوطني:</strong> {data.national_id || data.nationalId}</p>
            <p><strong>الرتبة:</strong> {data.rank_title || data.rank}</p>
            <p><strong>الفرع:</strong> {data.branch}</p>
            <p><strong>تاريخ الميلاد:</strong> {data.birth_date || data.birthDate}</p>
          </div>
        </div>

        <div className="qr-code-section">
          <QRCode value={qrText} size={120} />
          <p>البيانات الأساسية</p>
        </div>
      </div>
    </div>
  );
}

export default EmployeeCard;
