import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./EmployeeProfile.css";

function bufferToBase64(bufferObj) {
  if (!bufferObj || !bufferObj.data) return null;
  try {
    const bytes = bufferObj.data;
    let binary = "";
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary);
  } catch {
    return null;
  }
}

function resolvePhotoSrc(photo) {
  if (!photo) return null;

  if (typeof photo === "string") {
    if (photo.startsWith("data:image")) return photo;
    if (photo.startsWith("http")) return photo;
    return `http://localhost:5000/uploads/${photo}`;
  }

  if (photo && photo.data) {
    const base64 = bufferToBase64(photo);
    return base64 ? `data:image/jpeg;base64,${base64}` : null;
  }

  return null;
}

export default function EmployeeProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/employees/${id}`)
      .then((res) => res.json())
      .then((data) => setEmployee(data))
      .catch(() => {});
  }, [id]);

  const printPage = () => window.print();

  if (!employee) return <p className="loading">جاري تحميل البيانات...</p>;

  const photoSrc = resolvePhotoSrc(employee.photo);

  return (
    <div className="profile-container">

      <div className="print-hide top-bar">
        <button className="btn-back" onClick={() => navigate(-1)}>رجوع</button>
        <button className="btn-print" onClick={printPage}>🖨️ طباعة</button>
      </div>

      {/* HEADER */}
      <div className="report-header">
        <div className="header-text">
          <h2>وزارة الداخلية</h2>
          <h3>جهاز مكافحة الهجرة غير الشرعية</h3>
          <h4>منظومة القوة العمومية</h4>
          <h1 className="report-title">تقرير بيانات فرد</h1>
        </div>

        <div className="header-logo">
          <img src="/logo.png" alt="logo" />
        </div>
      </div>

      {/* PHOTO + MAIN INFO */}
      <div className="header-box">

        <div className="photo-box">
          {photoSrc ? (
            <img src={photoSrc} alt="profile" />
          ) : (
            <div className="no-photo">لا توجد صورة</div>
          )}
        </div>

        <div className="main-info">
          <h2 className="emp-name">{employee.full_name}</h2>
          <p><b>الرتبة:</b> {employee.rank_title || "—"}</p>
          <p><b>الفرع:</b> {employee.branch || "—"}</p>

          <div className="emp-basic-lines">
            <p><b>الرقم العسكري:</b> {employee.military_number}</p>
            <p><b>الرقم الوطني:</b> {employee.national_id}</p>
          </div>
        </div>
      </div>

      {/* ALL DATA SECTIONS */}
      {renderSection("البيانات الأساسية", {
        "الرقم العسكري": employee.military_number,
        "الرقم الوطني": employee.national_id,
        "التصنيف": employee.classification,
        "الحالة الاجتماعية": employee.marital_status,
      })}

      {renderSection("البيانات الشخصية", {
        "اسم الأم": employee.mother_name,
        "تاريخ الميلاد": employee.birth_date,
        "مكان الميلاد": employee.birth_place,
        "المدينة": employee.city,
        "نقطة الدلالة": employee.nearest_point,
        "فصيلة الدم": employee.blood_type,
      })}

      {renderSection("الاتصال والمالية", {
        "الهاتف": employee.phone,
        "المصرف": employee.bank,
        "رقم الحساب": employee.account_number,
        "الرقم الضماني": employee.insurance_number,
      })}

      {renderSection("البيانات الوظيفية", {
        "المؤهل": employee.education,
        "التخصص": employee.scientific_specialty,
        "جهة التعيين": employee.assign_unit,
        "تاريخ التعيين": employee.assign_date,
        "جهة الانتداب": employee.secondment_unit,
        "تاريخ الانتداب": employee.secondment_date,
        "نهاية الانتداب": employee.secondment_end_date,
        "العمل المسند": employee.job_assigned,
        "الجهة الحالية": employee.current_affiliation,
        "الجهة السابقة": employee.previous_affiliation,
      })}

      {renderSection("الترقيات", {
        "الرتبة المعيّن بها": employee.assigned_rank,
        "تاريخ آخر ترقية": employee.last_promotion_date,
        "الدرجة": employee.degree,
        "نوع الترقية": employee.promotion_type,
        "رقم قرار الترقية": employee.promotion_decision_number,
      })}

      <footer className="report-footer print-only">
        <p>وثيقة رسمية – جهاز مكافحة الهجرة غير الشرعية</p>
        <p>لا يجوز تداولها خارج نطاق العمل</p>
      </footer>
    </div>
  );
}

function renderSection(title, fields) {
  return (
    <div className="section-box">
      <h3 className="section-title">{title}</h3>
      <div className="section-grid">
        {Object.entries(fields).map(([label, value], idx) => (
          <div className="item" key={idx}>
            <label>{label}</label>
            <span>{value || "—"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
