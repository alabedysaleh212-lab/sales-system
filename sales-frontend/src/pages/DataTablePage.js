import React, { useEffect, useState } from "react";
import "./DataTablePage.css";
import { useNavigate } from "react-router-dom";

function DataTablePage() {
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/employees")
      .then((res) => res.json())
      .then((data) => setEmployees(data))
      .catch((err) => console.error("❌ خطأ في جلب البيانات:", err));
  }, []);

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.full_name?.includes(searchTerm) ||
      emp.military_number?.includes(searchTerm) ||
      emp.national_id?.includes(searchTerm)
  );

  return (
    <div className="data-table-container">
      <h2>📋 سجلات الأفراد</h2>

      <input
        type="text"
        placeholder="🔍 بحث بالاسم أو الرقم العسكري أو الوطني..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      <table className="data-table">
        <thead>
          <tr>
            <th>الفرع</th>
            <th>الاسم الكامل</th>
            <th>الرقم العسكري</th>
            <th>الرتبة</th>
            <th>الرقم الوطني</th>
            <th>التصنيف</th>
            <th>رقم الهاتف</th>
            <th>البنك</th>
            <th>رقم الحساب</th>
            <th>الحالة الاجتماعية</th>
            <th>اسم الأم</th>
            <th>تاريخ الميلاد</th>
            <th>المدينة</th>
            <th>المؤهل العلمي</th>
            <th>التخصص</th>
            <th>تاريخ التعيين</th>
            <th>تاريخ الترقية</th>
            <th>الدرجة</th>
            <th>نوع الترقية</th>
          </tr>
        </thead>
        <tbody>
          {filteredEmployees.length > 0 ? (
            filteredEmployees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.branch}</td>
                <td>{emp.full_name}</td>
                <td>{emp.military_number}</td>
                <td>{emp.rank}</td>
                <td>{emp.national_id}</td>
                <td>{emp.classification}</td>
                <td>{emp.phone}</td>
                <td>{emp.bank}</td>
                <td>{emp.account_number}</td>
                <td>{emp.marital_status}</td>
                <td>{emp.mother_name}</td>
                <td>{emp.birth_date}</td>
                <td>{emp.city}</td>
                <td>{emp.education}</td>
                <td>{emp.specialization}</td>
                <td>{emp.appointment_date}</td>
                <td>{emp.promotion_date}</td>
                <td>{emp.grade}</td>
                <td>{emp.promotion_type}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="19">⚠️ لا توجد بيانات</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* 🔘 أزرار التحكم */}
      <div className="buttons-container">
        <button className="back-btn" onClick={() => navigate("/main")}>
          🔙 رجوع
        </button>
        <button className="add-btn" onClick={() => navigate("/data-entry")}>
          ➕ إضافة جديد
        </button>
      </div>
    </div>
  );
}

export default DataTablePage;
