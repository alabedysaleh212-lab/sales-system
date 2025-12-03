// src/pages/monthlyReports/MainReportPage3.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MainReportStyles.css";

export default function MainReportPage3() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    duty_day: "",
    duty_night: "",
    patrols_count: "",
    checkpoints_count: "",

    food_requests: "",
    fuel_requests: "",
    equipment_requests: "",

    notes: "",

    report_file: null,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setForm({ ...form, report_file: e.target.files[0] });
  };

  const handlePrev = () => navigate("/monthly-reports/main/page2");

  const handleSave = () => {
    alert("✔️ تم حفظ التقرير النهائي بشكل مبدئي. سيتم لاحقاً دمجه مع الصفحات الأخرى.");
  };

  return (
    <div className="report-page">
      <h2 className="report-title">📄 الترجيعات الشهرية — الصفحة 3</h2>
      <p className="report-sub">التمام – الإمداد – الملاحظات – إرفاق الملفات</p>

      {/* ==================== 1 • التمام والواجبات ==================== */}
      <section className="section-box">
        <h3>📌 أولاً: التمام والواجبات</h3>

        <div className="grid-3">
          <div className="field">
            <label>التمام النهاري</label>
            <input
              name="duty_day"
              value={form.duty_day}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label>التمام الليلي</label>
            <input
              name="duty_night"
              value={form.duty_night}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label>عدد الدوريات</label>
            <input
              name="patrols_count"
              value={form.patrols_count}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label>عدد نقاط التفتيش</label>
            <input
              name="checkpoints_count"
              value={form.checkpoints_count}
              onChange={handleChange}
            />
          </div>
        </div>
      </section>

      {/* ==================== 2 • الإمداد والاحتياجات ==================== */}
      <section className="section-box">
        <h3>📌 ثانياً: الإمداد والاحتياجات</h3>

        <div className="grid-2">
          <div className="field">
            <label>طلبات التموين الغذائي</label>
            <textarea
              name="food_requests"
              value={form.food_requests}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label>طلبات الوقود</label>
            <textarea
              name="fuel_requests"
              value={form.fuel_requests}
              onChange={handleChange}
            />
          </div>

          <div className="field full">
            <label>طلبات المهمات والمعدات</label>
            <textarea
              name="equipment_requests"
              value={form.equipment_requests}
              onChange={handleChange}
            />
          </div>
        </div>
      </section>

      {/* ==================== 3 • الملاحظات العامة ==================== */}
      <section className="section-box">
        <h3>📌 ثالثاً: الملاحظات العامة</h3>

        <div className="field">
          <label>الملاحظات</label>
          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            placeholder="اكتب أي ملاحظات أو تقارير إضافية..."
          />
        </div>
      </section>

      {/* ==================== 4 • رفع الملفات ==================== */}
      <section className="section-box">
        <h3>📎 رابعاً: إرفاق ملف (اختياري)</h3>

        <div className="upload-box">
          <p>يمكنك تحميل ملفات: PDF – صور – Word</p>
          <input type="file" onChange={handleFileChange} />
        </div>
      </section>

      {/* ==================== 5 • ختم المسؤول ==================== */}
      <section className="section-box">
        <h3>📌 خامساً: ختم وإمضاء المسؤول</h3>
        <p style={{ marginBottom: "10px", color: "#333" }}>
          سيتم اعتماد توقيع المسؤول تلقائياً عند حفظ التقرير داخل المنظومة.
        </p>
      </section>

      {/* ==================== الأزرار ==================== */}
      <div className="nav-buttons">
        <button className="btn-back" onClick={handlePrev}>
          ⬅ رجوع للصفحة 2
        </button>

        <button className="save-button" onClick={handleSave}>
          💾 حفظ التقرير النهائي
        </button>
      </div>
    </div>
  );
}
