import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./IDCardPage.css";

function bufferToBase64(bufferObj) {
  if (!bufferObj || !bufferObj.data) return null;
  try {
    const bytes = bufferObj.data;
    let binary = "";
    for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
    return window.btoa(binary);
  } catch {
    return null;
  }
}

function resolvePhotoSrc(photo) {
  if (!photo) return null;

  if (typeof photo === "string") {
    return `http://localhost:5000/uploads/${photo}`;
  }

  if (photo && photo.data) {
    const base64 = bufferToBase64(photo);
    return base64 ? `data:image/jpeg;base64,${base64}` : null;
  }

  return null;
}

export default function IDCardPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/employees/${id}`)
      .then(res => res.json())
      .then(data => setEmployee(data));
  }, [id]);

  const printCard = () => window.print();

  if (!employee) return <p>جاري تحميل البيانات...</p>;

  const photoSrc = resolvePhotoSrc(employee.photo);

  return (
    <div className="idcard-container">
      <button className="btn-back" onClick={() => navigate(-1)}>رجوع</button>
      <div className="idcard">
        <div className="photo-box">
          {photoSrc ? <img src={photoSrc} alt="الصورة" /> : <div className="no-photo">لا صورة</div>}
        </div>

        <h2 className="name">{employee.full_name}</h2>
        <p className="field"><b>الرقم العسكري:</b> {employee.military_number}</p>
        <p className="field"><b>الرقم الوطني:</b> {employee.national_id}</p>
        <p className="field"><b>الرتبة:</b> {employee.rank_title}</p>
        <p className="field"><b>الفرع:</b> {employee.branch}</p>
      </div>

      <button className="btn-print" onClick={printCard}>🖨️ طباعة البطاقة</button>
    </div>
  );
}
