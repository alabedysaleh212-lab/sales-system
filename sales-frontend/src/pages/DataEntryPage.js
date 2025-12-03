// src/pages/DataEntryPage.js
import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./DataEntryPage.css";

// --- القوائم المنسدلة الكاملة ---
const branchOptions = [
  "ديوان رئاسة الجهاز",
  "فرع الجنوب الغربي -سبها",
  "فرع الجنوب الشرقي - الكفرة",
  "فرع المرج",
  "فرع بنغازي الكبرى",
  "فرع اجدابيا",
  "فرع البطنان (طبرق)",
  "فرع سرت (المنطقة الوسطى)",
  "مكتب القبة",
  "فرع الجبل الاخضر",
  "درنه"
];

const classificationOptions = ["تعيين", "ندب", "تكليف"];
const maritalStatusOptions = ["متزوج", "اعزب"];

const educationOptions = [
  "لا يوجد",
  "الشهادة ابتدائية",
  "الشهادة الاعدادية",
  "الشهادة الثانوية",
  "بكالوريوس",
  "دبلوم",
  "ماجستير",
  "دورة تدريبية"
];

const promotionTypeOptions = ["استحقاق", "استثنائية"];

// الحالة الابتدائية
const initialFormState = {
  branch: "",
  full_name: "",
  military_number: "",
  rank_title: "",
  national_id: "",
  classification: "",
  phone: "",
  bank: "",
  account_number: "",
  marital_status: "",
  insurance_number: "",
  mother_name: "",
  birth_date: "",
  birth_place: "",
  city: "",
  nearest_point: "",
  education: "",
  scientific_specialty: "",
  assign_unit: "",
  assign_date: "",
  secondment_unit: "",
  secondment_date: "",
  secondment_end_date: "",
  blood_type: "",
  id_card_number: "",
  passport_number: "",
  job_assigned: "",
  current_affiliation: "",
  previous_affiliation: "",
  assigned_rank: "",
  last_promotion_date: "",
  degree: "",
  promotion_type: "",
  promotion_decision_number: ""
};

export default function DataEntryPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialFormState);
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);

  const fileInputRef = useRef(null);

  // تغيير القيم
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // تغيير الصورة
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // زر "جديد"
  const handleNew = () => {
    setFormData(initialFormState);
    setPhoto(null);
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // إرسال البيانات إلى السيرفر
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    for (const key in formData) {
      if (formData[key]) data.append(key, formData[key]);
    }

    if (photo) data.append("photo", photo);

    try {
      const res = await fetch("http://localhost:5000/api/employees", {
        method: "POST",
        body: data,
      });

      const result = await res.json();

      if (res.ok) {
        alert("✔ تم حفظ البيانات بنجاح");
        handleNew();
      } else {
        alert("❌ فشل الحفظ: " + (result.error || "خطأ غير معروف"));
      }
    } catch (error) {
      alert("⚠ خطأ في الاتصال بالسيرفر");
    }
  };

  return (
    <div className="entry-page-container">
      <div className="entry-form-wrapper">
        
        {/* نموذج الإدخال */}
        <form onSubmit={handleSubmit} className="entry-form">
          <h2 className="form-title">📝 إدخال بيانات الأفراد</h2>

          {/* البيانات الأساسية */}
          <fieldset>
            <legend>البيانات الأساسية</legend>
            <div className="form-grid">

              <div className="form-group">
                <label>الفرع *</label>
                <select
                  name="branch"
                  value={formData.branch}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- اختر --</option>
                  {branchOptions.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>الاسم الرباعي *</label>
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>الرقم العسكري</label>
                <input
                  type="text"
                  name="military_number"
                  value={formData.military_number}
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

          {/* البيانات الشخصية */}
          <fieldset>
            <legend>البيانات الشخصية</legend>
            <div className="form-grid">

              <div className="form-group">
                <label>الرقم الوطني *</label>
                <input
                  type="text"
                  name="national_id"
                  value={formData.national_id}
                  onChange={handleChange}
                  required
                />
              </div>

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

              <div className="form-group">
                <label>الحالة الاجتماعية</label>
                <select
                  name="marital_status"
                  value={formData.marital_status}
                  onChange={handleChange}
                >
                  <option value="">-- اختر --</option>
                  {maritalStatusOptions.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>فصيلة الدم</label>
                <input
                  type="text"
                  name="blood_type"
                  value={formData.blood_type}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>رقم البطاقة</label>
                <input
                  type="text"
                  name="id_card_number"
                  value={formData.id_card_number}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>رقم الجواز</label>
                <input
                  type="text"
                  name="passport_number"
                  value={formData.passport_number}
                  onChange={handleChange}
                />
              </div>

            </div>
          </fieldset>

          {/* بيانات الاتصال */}
          <fieldset>
            <legend>الاتصال والسكن</legend>
            <div className="form-grid">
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
                <label>المدينة</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>أقرب نقطة دالة</label>
                <input
                  type="text"
                  name="nearest_point"
                  value={formData.nearest_point}
                  onChange={handleChange}
                />
              </div>
            </div>
          </fieldset>

          {/* البيانات المالية */}
          <fieldset>
            <legend>البيانات المالية</legend>
            <div className="form-grid">
              <div className="form-group">
                <label>المصرف</label>
                <input
                  type="text"
                  name="bank"
                  value={formData.bank}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>رقم الحساب</label>
                <input
                  type="text"
                  name="account_number"
                  value={formData.account_number}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>الرقم الضماني</label>
                <input
                  type="text"
                  name="insurance_number"
                  value={formData.insurance_number}
                  onChange={handleChange}
                />
              </div>
            </div>
          </fieldset>

          {/* البيانات الوظيفية */}
          <fieldset>
            <legend>البيانات الوظيفية</legend>
            <div className="form-grid">

              <div className="form-group">
                <label>التصنيف</label>
                <select
                  name="classification"
                  value={formData.classification}
                  onChange={handleChange}
                >
                  <option value="">-- اختر --</option>
                  {classificationOptions.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>المؤهل العلمي</label>
                <select
                  name="education"
                  value={formData.education}
                  onChange={handleChange}
                >
                  <option value="">-- اختر --</option>
                  {educationOptions.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>التخصص العلمي</label>
                <input
                  type="text"
                  name="scientific_specialty"
                  value={formData.scientific_specialty}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>جهة التعيين</label>
                <input
                  type="text"
                  name="assign_unit"
                  value={formData.assign_unit}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>تاريخ التعيين</label>
                <input
                  type="date"
                  name="assign_date"
                  value={formData.assign_date}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>جهة الانتداب</label>
                <input
                  type="text"
                  name="secondment_unit"
                  value={formData.secondment_unit}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>تاريخ الانتداب</label>
                <input
                  type="date"
                  name="secondment_date"
                  value={formData.secondment_date}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>تاريخ نهاية الانتداب</label>
                <input
                  type="date"
                  name="secondment_end_date"
                  value={formData.secondment_end_date}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>العمل المسند</label>
                <input
                  type="text"
                  name="job_assigned"
                  value={formData.job_assigned}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>الجهة الحالية</label>
                <input
                  type="text"
                  name="current_affiliation"
                  value={formData.current_affiliation}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>الجهة السابقة</label>
                <input
                  type="text"
                  name="previous_affiliation"
                  value={formData.previous_affiliation}
                  onChange={handleChange}
                />
              </div>

            </div>
          </fieldset>

          {/* الترقيات */}
          <fieldset>
            <legend>الترقيات</legend>

            <div className="form-grid">

              <div className="form-group">
                <label>الرتبة المعيّن بها</label>
                <input
                  type="text"
                  name="assigned_rank"
                  value={formData.assigned_rank}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>آخر ترقية</label>
                <input
                  type="date"
                  name="last_promotion_date"
                  value={formData.last_promotion_date}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>الدرجة</label>
                <input
                  type="text"
                  name="degree"
                  value={formData.degree}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>نوع الترقية</label>
                <select
                  name="promotion_type"
                  value={formData.promotion_type}
                  onChange={handleChange}
                >
                  <option value="">-- اختر --</option>
                  {promotionTypeOptions.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>رقم قرار الترقية</label>
                <input
                  type="text"
                  name="promotion_decision_number"
                  value={formData.promotion_decision_number}
                  onChange={handleChange}
                />
              </div>

            </div>
          </fieldset>

          {/* زر الحفظ */}
          <div className="form-actions">
            <button className="btn-save" type="submit">
              💾 حفظ البيانات
            </button>
            <button className="btn-new" type="button" onClick={handleNew}>
              ➕ جديد
            </button>
          </div>
        </form>

        {/* قسم الصورة */}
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
            📸 اختر صورة
          </label>

          <input
            id="photo-upload"
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            ref={fileInputRef}
            hidden
          />
        </aside>
      </div>

      {/* زر الرجوع */}
      <button
        className="btn-back-fixed"
        onClick={() => navigate("/dashboard")}
      >
        🔙 رجوع
      </button>
    </div>
  );
}
