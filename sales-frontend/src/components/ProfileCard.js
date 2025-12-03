// src/components/ProfileCard.js
import React from "react";
import "./ProfileCard.css";
import QRCode from "react-qr-code";

function ProfileCard({ data, onClose }) {
  return (
    <div className="profile-overlay">
      <div className="profile-card">
        <button className="close-btn" onClick={onClose}>✖</button>

        <div className="profile-header">
          {data.photo ? (
            <img src={data.photo} alt={data.full_name} className="profile-photo" />
          ) : (
            <div className="no-photo">لا توجد صورة</div>
          )}
          <h2>{data.full_name}</h2>
          <p>{data.rank}</p>
        </div>

        <div className="profile-info">
          <p><strong>الفرع:</strong> {data.branch}</p>
          <p><strong>الرقم الوطني:</strong> {data.national_id}</p>
          <p><strong>جهة العمل الحالي:</strong> {data.current_affiliation}</p>
          <p><strong>جهة العمل السابق:</strong> {data.previous_affiliation}</p>
          <p><strong>التصنيف:</strong> {data.classification}</p>
          <p><strong>المؤهل:</strong> {data.education}</p>
          <p><strong>التخصص العلمي:</strong> {data.scientific_specialty}</p>
          <p><strong>جهة التعيين:</strong> {data.assign_unit}</p>
          <p><strong>تاريخ التعيين:</strong> {data.assign_date}</p>
          <p><strong>جهة الانتداب:</strong> {data.secondment_unit}</p>
          <p><strong>تاريخ الانتداب:</strong> {data.secondment_date}</p>
          <p><strong>نهاية الانتداب:</strong> {data.secondment_end_date}</p>
          <p><strong>فصيلة الدم:</strong> {data.blood_type}</p>
          <p><strong>رقم البطاقة:</strong> {data.id_card_number}</p>
          <p><strong>جواز السفر:</strong> {data.passport_number}</p>
          <p><strong>العمل المسند إليه:</strong> {data.job_assigned}</p>
          <p><strong>الرتبة المعين بها:</strong> {data.assigned_rank}</p>
          <p><strong>آخر ترقية:</strong> {data.last_promotion_date}</p>
          <p><strong>الدرجة:</strong> {data.degree}</p>
          <p><strong>نوع الترقية:</strong> {data.promotion_type}</p>
          <p><strong>رقم قرار الترقية:</strong> {data.promotion_decision_number}</p>
          <p><strong>الهاتف:</strong> {data.phone}</p>
          <p><strong>تاريخ الميلاد:</strong> {data.birth_date}</p>
          <p><strong>مكان الميلاد:</strong> {data.birth_place}</p>
          <p><strong>المدينة / المنطقة:</strong> {data.city}</p>
        </div>

        <div className="profile-qr">
          <QRCode value={`ID:${data._id} Name:${data.full_name}`} size={100} />
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
