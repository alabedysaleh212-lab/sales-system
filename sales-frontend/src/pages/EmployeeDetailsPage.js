import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EmployeeDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/employees/${id}`);
        const data = await res.json();
        setEmployee(data);
      } catch (error) {
        console.error("خطأ في جلب البيانات:", error);
      }
    };
    fetchEmployee();
  }, [id]);

  if (!employee) return <p>⏳ جاري التحميل...</p>;

  return (
    <div style={{ padding: 20, direction: 'rtl' }}>
      <button onClick={() => navigate(-1)}>⬅ رجوع</button>
      <h2>📋 تفاصيل الفرد</h2>
      <div>
        {Object.entries(employee).map(([key, value]) => (
          <p key={key}><strong>{key}:</strong> {value || "—"}</p>
        ))}
      </div>
    </div>
  );
}

export default EmployeeDetailsPage;