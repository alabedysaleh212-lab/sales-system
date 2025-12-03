// src/App.js (النسخة النهائية والمنظمة)
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import MainSystem from "./MainSystem";
import DataEntryPage from "./pages/DataEntryPage";
import SearchPage from "./pages/SearchPage";

// تأكد من استيراد هذه الصفحة أيضًا إذا لم تكن مستوردة
import EmployeeDetailsPage from "./pages/EmployeeDetailsPage"; 

function App() {
  return (
    <Router>
      <Routes>
        {/* --- المسارات الأساسية --- */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/main" element={<MainSystem />} />
        <Route path="/search" element={<SearchPage />} />
        
        {/* --- مسارات صفحة الإدخال (للإنشاء والتعديل) --- */}
        <Route path="/data-entry" element={<DataEntryPage />} />       {/* هذا المسار للإدخال الجديد */}
        <Route path="/data-entry/:id" element={<DataEntryPage />} />  {/* وهذا المسار للتعديل */}

        {/* --- مسار صفحة التفاصيل --- */}
        <Route path="/employee/:id" element={<EmployeeDetailsPage />} />
      </Routes>
    </Router>
  );
}

export default App;