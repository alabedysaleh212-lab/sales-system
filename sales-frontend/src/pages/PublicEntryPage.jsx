import React, { useState, useRef } from "react";
import "./DataEntryPage.css"; 
import { useNavigate } from "react-router-dom";

const initialFormState = {
  full_name: "",
  national_id: "",
  phone: "",
  branch: "",
  rank_title: "",
  military_number: "",
  mother_name: "",
  birth_date: "",
  birth_place: "",
  city: "",
  nearest_point: "",
  marital_status: "",
};

export default function PublicEntryPage() {
  const [formData, setFormData] = useState(initialFormState);
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);

  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleNew = () => {
    setFormData(initialFormState);
    setPhoto(null);
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    for (const key in formData) {
      data.append(key, formData[key] || "");
    }

    if (photo) data.append("photo", photo);

    try {
      const res = await fetch("http://localhost:5000/api/public-submissions", {
        method: "POST",
        body: data,
      });

      const result = await res.json();

      if (res.ok) {
        alert("✔ تم إرسال الطلب بنجاح، شكراً لك");
        handleNew();
      } else {
        alert("❌ فشل إرسال البيانات: " + (result.error || "خطأ غير معروف"));
      }
    } catch (error) {
      alert("⚠ خطأ في الاتصال بالسيرفر");
    }
  };

  return (
    <div className="entry-page-container">

      <div className="entry-form-wrapper">
        <form onSubmit={handleSubmit} className="entry-form">

          <h2 className="form-title">
            📝 نموذج تعبئة البيانات — جهاز مكافحة الهجرة
          </h2>

          <p style={{ textAlign: "center", marginBottom: 20 }}>
            الرجاء تعبئة جميع البيانات المطلوبة بدقة
          </p>

          <fieldset>
            <legend>البيانات الأساسية</legend>

            <div className="form-grid">

              <div className="form-group">
                <label>الاسم الكامل *</label>
                <input
                  type="text"
                  name="full_name"
                  required
                  value={formData.full_name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>الرقم الوطني *</label>
                <input
                  type="text"
                  name="national_id"
                  required
                  value={formData.national_id}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>رقم الهاتف</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>الفرع</label>
                <input
                  type="text"
                  name="branch"
                  value={formData.branch}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>الرتبة</label>
                <input
                  type="text"
                  name="rank_title"
                  value={formData.rank_title}
                  onChange={handleChange}
                />
              </div>

            </div>
          </fieldset>

          <fieldset>
            <legend>البيانات الشخصية</legend>

            <div className="form-grid">

              <div className="form-group">
                <label>اسم الأم</label>
                <input
                  type="text"
                  name="mother_name"
                  value={formData.mother_name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>تاريخ الميلاد</label>
                <input
                  type="date"
                  name="birth_date"
                  value={formData.birth_date}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>مكان الميلاد</label>
                <input
                  type="text"
                  name="birth_place"
                  value={formData.birth_place}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>المدينة</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>نقطة الدلالة</label>
                <input
                  type="text"
                  name="nearest_point"
                  value={formData.nearest_point}
                  onChange={handleChange}
                />
              </div>

            </div>
          </fieldset>

          <div className="form-actions">
            <button className="btn-save" type="submit">
              📤 إرسال البيانات
            </button>

            <button className="btn-new" type="button" onClick={handleNew}>
              🧹 مسح الحقول
            </button>
          </div>
        </form>

        <aside className="photo-section">
          <div className="photo-preview-box">
            {preview ? (
              <img src={preview} alt="معاينة" />
            ) : (
              <div className="photo-placeholder">
                <span>الصورة الشخصية</span>
              </div>
            )}
          </div>

          <label htmlFor="photo-upload" className="btn-upload">
            📸 رفع صورة
          </label>

          <input
            id="photo-upload"
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handlePhotoChange}
            hidden
          />

          <p style={{ marginTop: 10, fontSize: 13, textAlign: "center" }}>
            * الصورة اختيارية
          </p>

        </aside>
      </div>
    </div>
  );
}
