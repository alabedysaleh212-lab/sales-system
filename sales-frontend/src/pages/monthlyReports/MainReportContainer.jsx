// src/pages/monthlyReports/MainReportContainer.jsx
import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import ReportPage1 from "./ReportPage1";
import ReportPage2 from "./ReportPage2";
import ReportPage3 from "./ReportPage3";
import ReportPage4 from "./ReportPage4";
import ReportPage5 from "./ReportPage5";
import ReportPage6 from "./ReportPage6";
import ReportPage7 from "./ReportPage7";
import ReportPage8 from "./ReportPage8";
import ReportPage9 from "./ReportPage9";
import ReportPage10 from "./ReportPage10";
import ReportPage11 from "./ReportPage11";
import ReportPage12 from "./ReportPage12";
import ReportPage13 from "./ReportPage13";
import ReportPage14 from "./ReportPage14";
import ReportPage15 from "./ReportPage15";
import ReportPage16 from "./ReportPage16";
import ReportPage17 from "./ReportPage17";
import ReportPage18 from "./ReportPage18";
import ReportPage19 from "./ReportPage19";
import ReportPage20 from "./ReportPage20";
import ReportPage21 from "./ReportPage21";

export default function MainReportContainer() {

  const [data, setData] = useState({
    // قوة الجهاز (الصفحة 1 و 3)
    officers: {},
    ncos: {},
    staff: {},
    mainForce: {},
    attachedForce: {},

    // التعيينات والترقيات والنقل (الصفحة 2 الجديدة)
    promoOfficers: {},     // ترقيات الضباط
    promoNcos: {},         // ترقيات صف ضباط والأفراد
    promoStaff: {},        // ترقيات الموظفين

    transferOfficers: {},  // نقل الضباط
    transferNcos: {},      // نقل صف ضباط
    transferStaff: {},     // نقل الموظفين

    // باقي الصفحات
    weapons: {},
    vehicles: {},
    ammo: {},
    equipment: {},
    notes: {},
  });

  return (
    <Routes>

      {/* أول صفحة تفتح تلقائياً */}
      <Route index element={<Navigate to="page1" replace />} />

      {/* صفحة 1 — القوة العمومية */}
      <Route path="page1" element={<ReportPage1 data={data} setData={setData} />} />

      {/* صفحة 2 — التعيينات والترقيات (الصورة التي أرسلتها) */}
      <Route path="page2" element={<ReportPage3 data={data} setData={setData} />} />

      {/* صفحة 3 — قوة الجهاز والملحقين */}
      <Route path="page3" element={<ReportPage2 data={data} setData={setData} />} />

      {/* باقي الصفحات */}
      <Route path="page4" element={<ReportPage4 data={data} setData={setData} />} />
      <Route path="page5" element={<ReportPage5 data={data} setData={setData} />} />
      <Route path="page6" element={<ReportPage6 data={data} setData={setData} />} />
      <Route path="page7" element={<ReportPage7 data={data} setData={setData} />} />
      <Route path="page8" element={<ReportPage8 data={data} setData={setData} />} />
      <Route path="page9" element={<ReportPage9 data={data} setData={setData} />} />
      <Route path="page10" element={<ReportPage10 data={data} setData={setData} />} />
      <Route path="page11" element={<ReportPage11 data={data} setData={setData} />} />
      <Route path="page12" element={<ReportPage12 data={data} setData={setData} />} />
      <Route path="page13" element={<ReportPage13 data={data} setData={setData} />} />
      <Route path="page14" element={<ReportPage14 data={data} setData={setData} />} />
      <Route path="page15" element={<ReportPage15 data={data} setData={setData} />} />
      <Route path="page16" element={<ReportPage16 data={data} setData={setData} />} />
      <Route path="page17" element={<ReportPage17 data={data} setData={setData} />} />
      <Route path="page18" element={<ReportPage18 data={data} setData={setData} />} />
      <Route path="page19" element={<ReportPage19 data={data} setData={setData} />} />
      <Route path="page20" element={<ReportPage20 data={data} setData={setData} />} />
      <Route path="page21" element={<ReportPage21 data={data} setData={setData} />} />

    </Routes>
  );
}
