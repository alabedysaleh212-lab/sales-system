import React from "react";
import { Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import DataEntryPage from "./pages/DataEntryPage";
import SearchPage from "./pages/SearchPage";
import EmployeeProfile from "./pages/EmployeeProfile";
import EditEmployeeForm from "./pages/EditEmployeeForm";
import ReportsPage from "./pages/ReportsPage";
import PublicDataEntryPage from "./pages/PublicDataEntryPage";

import MonthlyReportsDashboard from "./pages/monthly/MonthlyReportsDashboard";

// ⭐ هذا أهم ملف — يدير كل الصفحات 1 إلى 21
import MainReportContainer from "./pages/monthlyReports/MainReportContainer";

function App() {
  return (
    <Routes>

      {/* الصفحة الرئيسية */}
      <Route path="/" element={<HomePage />} />

      {/* تسجيل الدخول */}
      <Route path="/login" element={<Login />} />

      {/* لوحة التحكم */}
      <Route path="/dashboard" element={<Dashboard />} />

      {/* إدخال جديد */}
      <Route path="/add" element={<DataEntryPage />} />

      {/* تعديل بيانات فرد */}
      <Route path="/edit/:id" element={<EditEmployeeForm />} />

      {/* صفحة البحث */}
      <Route path="/search" element={<SearchPage />} />

      {/* ملف فرد */}
      <Route path="/employee/:id" element={<EmployeeProfile />} />

      {/* صفحة التقارير */}
      <Route path="/reports" element={<ReportsPage />} />

      {/* صفحة الإدخال العامة */}
      <Route path="/public-entry" element={<PublicDataEntryPage />} />

      {/* صفحة اختيار الترجيعات */}
      <Route path="/monthly-reports" element={<MonthlyReportsDashboard />} />

      {/* ⭐⭐ صفحات الترجيعات 1–21 */}
      <Route path="/monthly-reports/main/*" element={<MainReportContainer />} />

    </Routes>
  );
}

export default App;
