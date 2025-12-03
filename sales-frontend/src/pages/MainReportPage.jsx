import React, { useState } from "react";
import "./monthlyMain.css"; // سننشئه بعد قليل
import GeneralStrengthSection from "../components/monthly/GeneralStrengthSection";
// لاحقًا: نستورد باقي الأقسام هنا

const sections = [
  { id: "general_strength", label: "تفصيل القوة العمومية – القوة البشرية" },
  { id: "appointments", label: "بيان التعيين" },
  { id: "promotions", label: "بيان الترقية" },
  { id: "transfers", label: "بيان النقل" },
  { id: "secondment", label: "بيان الندب" },
  { id: "loan", label: "بيان الإعارة" },
  { id: "leaves", label: "بيان الإجازات" },
  { id: "missions", label: "بيان الإيفاد" },
  { id: "study", label: "بيان التفرغ للدراسة" },
  { id: "service_end", label: "بيان إنهاء الخدمة" },
  { id: "dismiss", label: "بيان الفصل أو العزل" },
  { id: "death", label: "بيان الوفاة" },
  { id: "absence", label: "بيان الغياب عن العمل" },
  { id: "discipline", label: "بيان الانتفاض الإداري" },
  { id: "missing", label: "بيان المفقودين" },
  { id: "detained", label: "بيان الموقوفين احتياطيًا" },
  { id: "medical_rest", label: "بيان الراحة الطبية" },
  { id: "thanks", label: "بيان الشكر والثناء" },
  { id: "vehicles", label: "بيان الآليات" },
  { id: "weapons", label: "بيان الأسلحة" },
  { id: "devices", label: "بيان الأجهزة والتوقيعات" },
];

function MainReportPage() {
  const [activeIndex, setActiveIndex] = useState(0);

  // بيانات النموذج كله (الجهاز)
  const [formData, setFormData] = useState({
    // صفحة 1: القوة البشرية
    general_strength: {
      human: {
        officers: {
          لواء: "",
          عميد: "",
          عقيد: "",
          مقدم: "",
          رائد: "",
          نقيب: "",
          "ملازم أول": "",
          ملازم: "",
        },
        nco: {
          شرطي: "",
          عريف: "",
          "عريف أول": "",
          "رئيس عرفاء": "",
        },
        employees: {
          "8/د": "",
          "9/د": "",
          "10/د": "",
          "11/د": "",
          "12/د": "",
          "13/د": "",
          "14/د": "",
          "15/د": "",
          "16/د": "",
        },
      },
    },

    // باقي الصفحات نتركها الآن ككائنات فارغة، وسنملؤها لاحقًا
    appointments: {},
    promotions: {},
    transfers: {},
    secondment: {},
    loan: {},
    leaves: {},
    missions: {},
    study: {},
    service_end: {},
    dismiss: {},
    death: {},
    absence: {},
    discipline: {},
    missing: {},
    detained: {},
    medical_rest: {},
    thanks: {},
    vehicles: {},
    weapons: {},
    devices: {},
  });

  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());

  const currentSection = sections[activeIndex];

  const handleSectionChange = (sectionKey, value) => {
    setFormData((prev) => ({
      ...prev,
      [sectionKey]: value,
    }));
  };

  const handleSubmit = async () => {
    try {
      const res = await fetch("/api/main-monthly-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          month,
          year,
          data: formData,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        alert(json.message || "حدث خطأ في حفظ التقرير");
        return;
      }

      alert("✅ تم حفظ تقرير الجهاز الرئيسي بنجاح");
    } catch (err) {
      console.error(err);
      alert("⚠ خطأ في الاتصال بالخادم");
    }
  };

  const renderSection = () => {
    switch (currentSection.id) {
      case "general_strength":
        return (
          <GeneralStrengthSection
            value={formData.general_strength}
            onChange={(val) => handleSectionChange("general_strength", val)}
          />
        );

      // لاحقًا: سنضيف هنا:
      // case "appointments": return <AppointmentsSection ... />;
      // case "promotions": return <PromotionsSection ... />;
      // ...إلخ لجميع الأقسام

      default:
        return (
          <div className="placeholder-section">
            <p>
              سيتم تصميم هذه الصفحة ( {currentSection.label} ) بنفس النموذج الورقي،
              في الخطوة التالية إن شاء الله.
            </p>
          </div>
        );
    }
  };

  const goPrev = () => {
    if (activeIndex > 0) setActiveIndex(activeIndex - 1);
  };

  const goNext = () => {
    if (activeIndex < sections.length - 1) setActiveIndex(activeIndex + 1);
  };

  const monthsNames = [
    "يناير",
    "فبراير",
    "مارس",
    "أبريل",
    "مايو",
    "يونيو",
    "يوليو",
    "أغسطس",
    "سبتمبر",
    "أكتوبر",
    "نوفمبر",
    "ديسمبر",
  ];

  return (
    <div className="main-report-page" dir="rtl">
      <h1 className="main-report-title">
        الترجيعات الشهرية — تقرير الجهاز الرئيسي
      </h1>

      {/* اختيار الشهر والسنة */}
      <div className="report-meta-row">
        <div>
          <label>الشهر:</label>
          <select
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
          >
            {monthsNames.map((name, idx) => (
              <option key={idx} value={idx + 1}>
                {name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>السنة:</label>
          <input
            type="number"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
          />
        </div>
      </div>

      {/* شريط اختيار الصفحة */}
      <div className="sections-nav">
        {sections.map((sec, index) => (
          <button
            key={sec.id}
            className={
              index === activeIndex ? "section-tab active" : "section-tab"
            }
            onClick={() => setActiveIndex(index)}
          >
            {index + 1}- {sec.label}
          </button>
        ))}
      </div>

      {/* عنوان القسم الحالي */}
      <h2 className="current-section-title">
        {activeIndex + 1}- {currentSection.label}
      </h2>

      {/* محتوى القسم (الصفحة نفسها) */}
      <div className="section-content">{renderSection()}</div>

      {/* أزرار التنقل والحفظ */}
      <div className="report-actions">
        <button onClick={goPrev} disabled={activeIndex === 0}>
          ◀ السابق
        </button>

        <button onClick={goNext} disabled={activeIndex === sections.length - 1}>
          التالي ▶
        </button>

        <button className="save-button" onClick={handleSubmit}>
          💾 حفظ تقرير الجهاز
        </button>
      </div>
    </div>
  );
}

export default MainReportPage;
