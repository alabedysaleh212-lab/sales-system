// src/pages/EditEmployeeForm.jsx
import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./DataEntryPage.css";
import SuccessModal from "../components/SuccessModal"; // تأكيد بصري

// 🟦 دالة إصلاح التاريخ للعرض داخل input
function fixDate(dateString) {
  if (!dateString) return "";
  return dateString.split("T")[0]; // يحول 1995-03-14T22:00:00.000Z → 1995-03-14
}

export default function EditEmployeeForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({});
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);

  const API = "http://localhost:5000/api/employees";

  // ✔ تحميل بيانات الموظف
  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`${API}/${id}`);
        const data = await res.json();

        if (!res.ok) {
          alert("❌ لم يتم العثور على السجل");
          navigate("/search");
          return;
        }

        // 🟦 إصلاح التواريخ عند التحميل
        data.birth_date = fixDate(data.birth_date);
        data.assign_date = fixDate(data.assign_date);
        data.secondment_date = fixDate(data.secondment_date);
        data.secondment_end_date = fixDate(data.secondment_end_date);
        data.last_promotion_date = fixDate(data.last_promotion_date);

        setFormData(data);

        if (data.photo) {
          setPreview(`http://localhost:5000/uploads/${data.photo}`);
        }

        setLoading(false);
      } catch (e) {
        alert("⚠ فشل الاتصال بالخادم");
      }
    }
    load();
  }, [id, navigate]);

  // ✔ تعديل الحقول
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // ✔ تغيير الصورة
  const handlePhotoChange = (e) => {
    const f = e.target.files[0];
    if (f) {
      setPhoto(f);
      setPreview(URL.createObjectURL(f));
    }
  };

  // ✔ إرسال التعديل
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();

    for (const key in formData) data.append(key, formData[key]);
    if (photo) data.append("photo", photo);

    try {
      const res = await fetch(`${API}/${id}`, {
        method: "PUT",
        body: data,
      });
      const result = await res.json();

      if (res.ok) {
        setShowSuccess(true);
        setTimeout(() => {
          setShowSuccess(false);
          navigate(`/employee/${id}`);
        }, 2000);
      } else {
        alert(result.error || "❌ خطأ في التعديل");
      }
    } catch {
      alert("⚠ خطأ في الاتصال بالخادم");
    }
  };

  if (loading)
    return <h2 style={{ textAlign: "center" }}>جاري تحميل البيانات...</h2>;

  return (
    <div className="entry-page-container">
      <div className="entry-form-wrapper">
        <form onSubmit={handleSubmit} className="entry-form">
          <h2 className="form-title">✏ تعديل بيانات الفرد</h2>

          {/* === البيانات الأساسية === */}
          <fieldset>
            <legend>البيانات الأساسية</legend>
            <div className="form-grid">
              <div className="form-group">
                <label>الفرع</label>
                <input
                  name="branch"
                  value={formData.branch || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>الاسم الكامل</label>
                <input
                  name="full_name"
                  value={formData.full_name || ""}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>الرقم العسكري</label>
                <input
                  name="military_number"
                  value={formData.military_number || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>الرتبة</label>
                <input
                  name="rank_title"
                  value={formData.rank_title || ""}
                  onChange={handleChange}
                />
              </div>
            </div>
          </fieldset>

          {/* === البيانات الشخصية === */}
          <fieldset>
            <legend>البيانات الشخصية</legend>
            <div className="form-grid">
              <div className="form-group">
                <label>الرقم الوطني</label>
                <input
                  name="national_id"
                  value={formData.national_id || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>اسم الأم</label>
                <input
                  name="mother_name"
                  value={formData.mother_name || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>تاريخ الميلاد</label>
                <input
                  type="date"
                  name="birth_date"
                  value={formData.birth_date || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>مكان الميلاد</label>
                <input
                  name="birth_place"
                  value={formData.birth_place || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>المدينة</label>
                <input
                  name="city"
                  value={formData.city || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>نقطة الدلالة</label>
                <input
                  name="nearest_point"
                  value={formData.nearest_point || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>الحالة الاجتماعية</label>
                <input
                  name="marital_status"
                  value={formData.marital_status || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>فصيلة الدم</label>
                <input
                  name="blood_type"
                  value={formData.blood_type || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>رقم البطاقة</label>
                <input
                  name="id_card_number"
                  value={formData.id_card_number || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>رقم الجواز</label>
                <input
                  name="passport_number"
                  value={formData.passport_number || ""}
                  onChange={handleChange}
                />
              </div>
            </div>
          </fieldset>

          {/* === الاتصال والمالية === */}
          <fieldset>
            <legend>الاتصال والمالية</legend>
            <div className="form-grid">
              <div className="form-group">
                <label>الهاتف</label>
                <input
                  name="phone"
                  value={formData.phone || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>المصرف</label>
                <input
                  name="bank"
                  value={formData.bank || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>رقم الحساب</label>
                <input
                  name="account_number"
                  value={formData.account_number || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>الرقم الضماني</label>
                <input
                  name="insurance_number"
                  value={formData.insurance_number || ""}
                  onChange={handleChange}
                />
              </div>
            </div>
          </fieldset>

          {/* === البيانات الوظيفية === */}
          <fieldset>
            <legend>البيانات الوظيفية</legend>
            <div className="form-grid">
              <div className="form-group">
                <label>التصنيف</label>
                <input
                  name="classification"
                  value={formData.classification || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>المؤهل العلمي</label>
                <input
                  name="education"
                  value={formData.education || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>التخصص</label>
                <input
                  name="scientific_specialty"
                  value={formData.scientific_specialty || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>جهة التعيين</label>
                <input
                  name="assign_unit"
                  value={formData.assign_unit || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>تاريخ التعيين</label>
                <input
                  type="date"
                  name="assign_date"
                  value={formData.assign_date || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>جهة الانتداب</label>
                <input
                  name="secondment_unit"
                  value={formData.secondment_unit || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>تاريخ الانتداب</label>
                <input
                  type="date"
                  name="secondment_date"
                  value={formData.secondment_date || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>تاريخ نهاية الانتداب</label>
                <input
                  type="date"
                  name="secondment_end_date"
                  value={formData.secondment_end_date || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>العمل المسند</label>
                <input
                  name="job_assigned"
                  value={formData.job_assigned || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>الجهة الحالية</label>
                <input
                  name="current_affiliation"
                  value={formData.current_affiliation || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>الجهة السابقة</label>
                <input
                  name="previous_affiliation"
                  value={formData.previous_affiliation || ""}
                  onChange={handleChange}
                />
              </div>
            </div>
          </fieldset>

          {/* === الترقيات === */}
          <fieldset>
            <legend>الترقيات</legend>
            <div className="form-grid">
              <div className="form-group">
                <label>الرتبة المعيّن بها</label>
                <input
                  name="assigned_rank"
                  value={formData.assigned_rank || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>آخر ترقية</label>
                <input
                  type="date"
                  name="last_promotion_date"
                  value={formData.last_promotion_date || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>الدرجة</label>
                <input
                  name="degree"
                  value={formData.degree || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>نوع الترقية</label>
                <input
                  name="promotion_type"
                  value={formData.promotion_type || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>رقم قرار الترقية</label>
                <input
                  name="promotion_decision_number"
                  value={formData.promotion_decision_number || ""}
                  onChange={handleChange}
                />
              </div>
            </div>
          </fieldset>

          {/* === أزرار === */}
          <div className="form-actions">
            <button type="submit" className="btn-save">💾 حفظ التعديلات</button>
            <button type="button" className="btn-new" onClick={() => navigate(-1)}>
              🔙 رجوع
            </button>
          </div>
        </form>

        {/* === قسم الصورة === */}
        <aside className="photo-section">
          <div className="photo-preview-box">
            {preview ? (
              <img src={preview} alt="الصورة" />
            ) : (
              <div className="photo-placeholder">
                <span>لا توجد صورة</span>
              </div>
            )}
          </div>

          <label htmlFor="photo-upload" className="btn-upload">📸 تغيير الصورة</label>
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

      {/* نافذة النجاح */}
      {showSuccess && (
        <SuccessModal
          message="تم تحديث البيانات بنجاح ✔"
          onClose={() => setShowSuccess(false)}
        />
      )}
    </div>
  );
}
