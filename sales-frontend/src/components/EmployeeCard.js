// src/components/EmployeeCard.js
import React, { useEffect, useState } from "react";
import "./EmployeeCard.css";
import QRCode from "qrcode";
import logo from "../assets/military-logo.png"; // تأكد من وجود الملف

function EmployeeCard({ data, onClose }) {
  const [qrImage, setQrImage] = useState("");

  // تفكيك البيانات مع قيم افتراضية
  const {
    full_name = "-",
    rank_title = "-",
    branch = "-",
    military_number = "-",
    national_id = "-",
    phone = "-",
    classification = "-",
    photoUrl,
  } = data || {};

  // توليد QR عند فتح البطاقة
  useEffect(() => {
    if (!data) return;

    const qrText = `
الاسم: ${full_name}
الرقم العسكري: ${military_number}
الرقم الوطني: ${national_id}
الرتبة: ${rank_title}
الفرع: ${branch}
    `;

    QRCode.toDataURL(qrText)
      .then((url) => setQrImage(url))
      .catch((err) => console.error("QR error:", err));
  }, [data, full_name, military_number, national_id, rank_title, branch]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="employee-card-overlay">
      <div className="employee-card-container">
        {/* زر إغلاق */}
        <button className="close-btn" onClick={onClose}>
          ✖
        </button>

        {/* رأس البطاقة: الشعار + عنوان رسمي */}
        <div className="card-header">
          <div className="card-header-right">
            <img src={logo} alt="شعار" className="card-logo" />
            <div className="card-header-text">
              <div className="card-org-name">جهاز مكافحة الهجرة غير الشرعية</div>
              <div className="card-system-name">منظومة القوة العمومية</div>
              <div className="card-title">بطاقة بيانات فرد</div>
            </div>
          </div>
        </div>

        {/* القسم العلوي: الصورة + الاسم والرتبة والفرع */}
        <div className="card-top">
          <div className="photo-wrapper">
            {photoUrl ? (
              <img
                src={photoUrl}
                alt="صورة الفرد"
                className="employee-photo"
              />
            ) : (
              <div className="no-photo">لا توجد صورة</div>
            )}
          </div>

          <div className="main-info">
            <h2 className="person-name">{full_name}</h2>
            <p className="person-rank">الرتبة: {rank_title}</p>
            <p className="person-branch">الفرع: {branch}</p>
          </div>
        </div>

        {/* شبكة البيانات الأساسية */}
        <div className="card-body">
          <div className="info-grid">
            <div className="info-item">
              <span className="label">الرقم العسكري</span>
              <span className="value">{military_number}</span>
            </div>
            <div className="info-item">
              <span className="label">الرقم الوطني</span>
              <span className="value">{national_id}</span>
            </div>
            <div className="info-item">
              <span className="label">الهاتف</span>
              <span className="value">{phone}</span>
            </div>
            <div className="info-item">
              <span className="label">التصنيف</span>
              <span className="value">{classification}</span>
            </div>
          </div>
        </div>

        {/* QR + زر طباعة */}
        <div className="card-extra">
          <div className="qr-box">
            {qrImage && <img src={qrImage} alt="QR Code" className="qr-img" />}
          </div>
          <button className="btn-print-card" onClick={handlePrint}>
            🖨️ طباعة البطاقة
          </button>
        </div>

        {/* ذيل البطاقة */}
        <div className="card-footer">
          <span>وثيقة تعريف داخلية للاستخدام الرسمي فقط</span>
        </div>
      </div>
    </div>
  );
}

export default EmployeeCard;
