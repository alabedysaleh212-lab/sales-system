// src/pages/PersonnelForm.js
import React, { useState } from "react";
import "./PersonnelForm.css";

function PersonnelForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    rank: "",
    serviceNumber: "",
    department: "",
    position: "",
    dateOfBirth: "",
    phoneNumber: "",
    email: "",
    address: "",
    joinDate: "",
    photo: null,
    notes: "",
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "photo") {
      setFormData({ ...formData, photo: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("تم حفظ البيانات بنجاح!");
    // هنا يمكن إضافة الكود لحفظ البيانات في قاعدة البيانات
  };

  return (
    <div className="form-background">
      <div className="form-container">
        <h1>نموذج تسجيل بيانات القوة العمومية</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>الاسم الكامل</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>الرتبة</label>
            <select name="rank" value={formData.rank} onChange={handleChange} required>
              <option value="">اختر الرتبة</option>
              <option value="جندي">جندي</option>
              <option value="عريف">عريف</option>
              <option value="رقيب">رقيب</option>
              <option value="ملازم">ملازم</option>
              <option value="نقيب">نقيب</option>
              <option value="رائد">رائد</option>
            </select>
          </div>

          <div className="form-group">
            <label>رقم الخدمة</label>
            <input
              type="text"
              name="serviceNumber"
              value={formData.serviceNumber}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>الإدارة</label>
            <input
              type="text"
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>الوظيفة</label>
            <input
              type="text"
              name="position"
              value={formData.position}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>تاريخ الميلاد</label>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>رقم الهاتف</label>
            <input
              type="text"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>البريد الإلكتروني</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>العنوان</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>تاريخ الانضمام</label>
            <input
              type="date"
              name="joinDate"
              value={formData.joinDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>صورة الموظف</label>
            <input type="file" name="photo" accept="image/*" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>ملاحظات</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="4"
            ></textarea>
          </div>

          <button type="submit" className="submit-btn">حفظ البيانات</button>
        </form>
      </div>
    </div>
  );
}

export default PersonnelForm;
