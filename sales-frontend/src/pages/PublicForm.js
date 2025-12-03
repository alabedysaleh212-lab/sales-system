import React, { useState } from "react";
import "./PublicForm.css";

export default function PublicForm() {
  const [formData, setFormData] = useState({
    full_name: "",
    national_id: "",
    phone: "",
    birth_date: "",
    city: "",
    nearest_point: "",
    education: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/public-form", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (res.ok) setSubmitted(true);
    else alert("حدث خطأ أثناء إرسال الطلب");
  };

  if (submitted)
    return (
      <div className="public-success">
        <h2>✔ تم إرسال طلبك بنجاح</h2>
        <p>سيقوم فريق الموارد البشرية بمراجعة بياناتك.</p>
      </div>
    );

  return (
    <div className="public-form-container">
      <h1>📝 نموذج تسجيل بيانات الموظفين</h1>
      <p>يرجى إدخال بياناتك بدقة</p>

      <form className="public-form" onSubmit={handleSubmit}>

        <label>الاسم الرباعي *</label>
        <input type="text" name="full_name" required onChange={handleChange} />

        <label>الرقم الوطني *</label>
        <input type="text" name="national_id" required onChange={handleChange} />

        <label>رقم الهاتف *</label>
        <input type="text" name="phone" required onChange={handleChange} />

        <label>تاريخ الميلاد</label>
        <input type="date" name="birth_date" onChange={handleChange} />

        <label>المدينة</label>
        <input type="text" name="city" onChange={handleChange} />

        <label>أقرب نقطة دالة</label>
        <input type="text" name="nearest_point" onChange={handleChange} />

        <label>المؤهل العلمي</label>
        <input type="text" name="education" onChange={handleChange} />

        <button type="submit" className="btn-submit">🚀 إرسال</button>
      </form>
    </div>
  );
}
