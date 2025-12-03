import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MainReportStyles.css"; // ملف التنسيق المشترك للصفحات

export default function MainReportPage2() {
  const navigate = useNavigate();

  // تخزين البيانات
  const [form, setForm] = useState({
    // الآليات
    vehicles_total: "",
    vehicles_working: "",
    vehicles_broken: "",
    vehicles_under_fix: "",
    vehicles_missions: "",

    // الأسلحة
    weapons_total: "",
    weapons_working: "",
    weapons_broken: "",
    weapons_missing: "",

    // الذخائر
    ammo_9mm: "",
    ammo_556: "",
    ammo_762: "",
    ammo_12_7: "",
    ammo_other: "",

    // المهمات
    mission_uniforms: "",
    mission_shoes: "",
    mission_vests: "",
    mission_helmets: "",
    mission_other: "",

    // التموين
    fuel_total: "",
    fuel_used: "",
    fuel_remaining: "",
  });

  // تحديث الحقول
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleNext = () => navigate("/monthly-reports/main/page3");
  const handlePrev = () => navigate("/monthly-reports/main/page1");

  return (
    <div className="report-page">

      <h2 className="report-title">📄 الترجيعات الشهرية — الصفحة 2</h2>
      <p className="report-sub">آليات – أسلحة – ذخائر – مهمات – تموين</p>

      {/* ===================== قسم الآليات ===================== */}
      <section className="section-box">
        <h3>🚓 أولاً: الآليات</h3>

        <div className="grid-4">
          <div className="field">
            <label>إجمالي الآليات</label>
            <input name="vehicles_total" value={form.vehicles_total} onChange={handleChange} />
          </div>

          <div className="field">
            <label>الآليات العاملة</label>
            <input name="vehicles_working" value={form.vehicles_working} onChange={handleChange} />
          </div>

          <div className="field">
            <label>الآليات المعطوبة</label>
            <input name="vehicles_broken" value={form.vehicles_broken} onChange={handleChange} />
          </div>

          <div className="field">
            <label>تحت الصيانة</label>
            <input name="vehicles_under_fix" value={form.vehicles_under_fix} onChange={handleChange} />
          </div>

          <div className="field full">
            <label>الآليات المستخدمة في المهام</label>
            <input name="vehicles_missions" value={form.vehicles_missions} onChange={handleChange} />
          </div>
        </div>
      </section>

      {/* ===================== قسم الأسلحة ===================== */}
      <section className="section-box">
        <h3>🔫 ثانياً: الأسلحة</h3>

        <div className="grid-4">
          <div className="field">
            <label>إجمالي الأسلحة</label>
            <input name="weapons_total" value={form.weapons_total} onChange={handleChange} />
          </div>

          <div className="field">
            <label>الأسلحة العاملة</label>
            <input name="weapons_working" value={form.weapons_working} onChange={handleChange} />
          </div>

          <div className="field">
            <label>الأسلحة المعطوبة</label>
            <input name="weapons_broken" value={form.weapons_broken} onChange={handleChange} />
          </div>

          <div className="field">
            <label>المفقودة أو الغير موجودة</label>
            <input name="weapons_missing" value={form.weapons_missing} onChange={handleChange} />
          </div>
        </div>
      </section>

      {/* ===================== قسم الذخائر ===================== */}
      <section className="section-box">
        <h3>💥 ثالثاً: الذخائر</h3>

        <div className="grid-5">
          <div className="field">
            <label>٩ ملم</label>
            <input name="ammo_9mm" value={form.ammo_9mm} onChange={handleChange} />
          </div>

          <div className="field">
            <label>٥.٥٦</label>
            <input name="ammo_556" value={form.ammo_556} onChange={handleChange} />
          </div>

          <div className="field">
            <label>٧.٦٢</label>
            <input name="ammo_762" value={form.ammo_762} onChange={handleChange} />
          </div>

          <div className="field">
            <label>١٢.٧</label>
            <input name="ammo_12_7" value={form.ammo_12_7} onChange={handleChange} />
          </div>

          <div className="field">
            <label>ذخائر أخرى</label>
            <input name="ammo_other" value={form.ammo_other} onChange={handleChange} />
          </div>
        </div>
      </section>

      {/* ===================== قسم المهمات ===================== */}
      <section className="section-box">
        <h3>🎒 رابعاً: المهمات</h3>

        <div className="grid-4">
          <div className="field">
            <label>اللباس العسكري</label>
            <input name="mission_uniforms" value={form.mission_uniforms} onChange={handleChange} />
          </div>

          <div className="field">
            <label>الأحذية</label>
            <input name="mission_shoes" value={form.mission_shoes} onChange={handleChange} />
          </div>

          <div className="field">
            <label>الصدريات</label>
            <input name="mission_vests" value={form.mission_vests} onChange={handleChange} />
          </div>

          <div className="field">
            <label>الخوذ</label>
            <input name="mission_helmets" value={form.mission_helmets} onChange={handleChange} />
          </div>

          <div className="field full">
            <label>مهمات أخرى</label>
            <input name="mission_other" value={form.mission_other} onChange={handleChange} />
          </div>
        </div>
      </section>

      {/* ===================== قسم التموين ===================== */}
      <section className="section-box">
        <h3>⛽ خامساً: التموين</h3>

        <div className="grid-3">
          <div className="field">
            <label>إجمالي الوقود</label>
            <input name="fuel_total" value={form.fuel_total} onChange={handleChange} />
          </div>

          <div className="field">
            <label>الوقود المستخدم</label>
            <input name="fuel_used" value={form.fuel_used} onChange={handleChange} />
          </div>

          <div className="field">
            <label>المتبقي</label>
            <input name="fuel_remaining" value={form.fuel_remaining} onChange={handleChange} />
          </div>
        </div>
      </section>

      {/* ===================== أزرار التنقل ===================== */}
      <div className="nav-buttons">
        <button className="btn-back" onClick={handlePrev}>⬅ رجوع للصفحة 1</button>
        <button className="btn-next" onClick={handleNext}>الصفحة التالية ➡</button>
      </div>
    </div>
  );
}
