import React, { useState, useRef } from "react";
import "./DataEntryPage.css"; // نفس تصميم صفحة الإدخال

export default function PublicDataEntryPage() {
  const [formData, setFormData] = useState({});
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const fileInputRef = useRef(null);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    for (const key in formData) data.append(key, formData[key]);
    if (photo) data.append("photo", photo);

    const res = await fetch("http://localhost:5000/api/public-submissions", {
      method: "POST",
      body: data,
    });

    const result = await res.json();

    if (res.ok) {
      alert("✔ تم إرسال بياناتك — سيتم مراجعتها من قبل الإدارة");
      setFormData({});
      setPhoto(null);
      setPreview(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } else {
      alert("❌ فشل الإرسال: " + result.error);
    }
  };

  return (
    <div className="entry-page-container">
      <div className="entry-form-wrapper">

        <form onSubmit={handleSubmit} className="entry-form">
          <h2 className="form-title">📝 نموذج تقديم بيانات الموظف</h2>

          {/* =========================
              البيانات الأساسية
          ========================== */}
          <fieldset>
            <legend>البيانات الأساسية</legend>
            <div className="form-grid">

              <div className="form-group">
                <label>الفرع *</label>
                <input name="branch" onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label>الاسم الكامل *</label>
                <input name="full_name" onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label>الرقم العسكري</label>
                <input name="military_number" onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>الرتبة</label>
                <input name="rank_title" onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>الرقم الوطني *</label>
                <input name="national_id" onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label>التصنيف</label>
                <select name="classification" onChange={handleChange}>
                  <option value="">-- اختر --</option>
                  <option>تعيين</option>
                  <option>ندب</option>
                  <option>تكليف</option>
                </select>
              </div>

            </div>
          </fieldset>

          {/* =========================
              البيانات الشخصية
          ========================== */}
          <fieldset>
            <legend>البيانات الشخصية</legend>
            <div className="form-grid">

              <div className="form-group">
                <label>اسم الأم</label>
                <input name="mother_name" onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>تاريخ الميلاد</label>
                <input type="date" name="birth_date" onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>مكان الميلاد</label>
                <input name="birth_place" onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>المدينة</label>
                <input name="city" onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>نقطة الدلالة</label>
                <input name="nearest_point" onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>الحالة الاجتماعية</label>
                <select name="marital_status" onChange={handleChange}>
                  <option value="">-- اختر --</option>
                  <option>متزوج</option>
                  <option>اعزب</option>
                </select>
              </div>

              <div className="form-group">
                <label>فصيلة الدم</label>
                <input name="blood_type" onChange={handleChange} />
              </div>

            </div>
          </fieldset>

          {/* =========================
              الاتصال والمالية
          ========================== */}
          <fieldset>
            <legend>الاتصال والمالية</legend>
            <div className="form-grid">

              <div className="form-group">
                <label>الهاتف</label>
                <input name="phone" onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>المصرف</label>
                <input name="bank" onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>رقم الحساب</label>
                <input name="account_number" onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>الرقم الضماني</label>
                <input name="insurance_number" onChange={handleChange} />
              </div>

            </div>
          </fieldset>

          {/* =========================
              البيانات الوظيفية
          ========================== */}
          <fieldset>
            <legend>البيانات الوظيفية</legend>
            <div className="form-grid">

              <div className="form-group">
                <label>المؤهل العلمي</label>
                <input name="education" onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>التخصص العلمي</label>
                <input name="scientific_specialty" onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>جهة التعيين</label>
                <input name="assign_unit" onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>تاريخ التعيين</label>
                <input type="date" name="assign_date" onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>جهة الانتداب</label>
                <input name="secondment_unit" onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>تاريخ الانتداب</label>
                <input type="date" name="secondment_date" onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>نهاية الانتداب</label>
                <input type="date" name="secondment_end_date" onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>العمل المسند</label>
                <input name="job_assigned" onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>الجهة الحالية</label>
                <input name="current_affiliation" onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>الجهة السابقة</label>
                <input name="previous_affiliation" onChange={handleChange} />
              </div>

            </div>
          </fieldset>

          {/* =========================
              الترقيات
          ========================== */}
          <fieldset>
            <legend>الترقيات</legend>
            <div className="form-grid">

              <div className="form-group">
                <label>الرتبة المعين بها</label>
                <input name="assigned_rank" onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>آخر ترقية</label>
                <input type="date" name="last_promotion_date" onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>الدرجة</label>
                <input name="degree" onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>نوع الترقية</label>
                <input name="promotion_type" onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>رقم قرار الترقية</label>
                <input name="promotion_decision_number" onChange={handleChange} />
              </div>

            </div>
          </fieldset>

          {/* =========================
              الصورة الشخصية
          ========================== */}
          <fieldset>
            <legend>الصورة الشخصية</legend>
            <div className="photo-preview-box">
              {preview ? (
                <img src={preview} alt="preview" />
              ) : (
                <div className="photo-placeholder">الصورة الشخصية</div>
              )}
            </div>

            <label htmlFor="photo-upload" className="btn-upload">
              📸 اختر صورة
            </label>

            <input
              id="photo-upload"
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handlePhotoChange}
              hidden
            />
          </fieldset>

          <div className="form-actions">
            <button className="btn-save" type="submit">
              📤 إرسال البيانات
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
