import React, { useEffect, useState } from "react";
import axios from "axios";

const PersonnelList = () => {
  const [personnel, setPersonnel] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // تحميل البيانات عند فتح الصفحة
  useEffect(() => {
    const fetchPersonnel = async () => {
      try {
        const response = await axios.get("http://localhost:4000/api/personnel");
        setPersonnel(response.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("حدث خطأ أثناء تحميل البيانات");
        setLoading(false);
      }
    };

    fetchPersonnel();
  }, []);

  // حذف سجل معين
  const handleDelete = async (id) => {
    if (window.confirm("هل أنت متأكد من حذف هذا السجل؟")) {
      try {
        await axios.delete(`http://localhost:4000/api/personnel/${id}`);
        setPersonnel(personnel.filter((p) => p.id !== id));
      } catch (err) {
        console.error(err);
        alert("فشل الحذف!");
      }
    }
  };

  if (loading) return <p>جارٍ تحميل البيانات...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "20px", direction: "rtl" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        🔰 قائمة بيانات القوة العمومية
      </h2>

      <table
        border="1"
        cellPadding="8"
        cellSpacing="0"
        style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "center",
          fontSize: "14px",
        }}
      >
        <thead style={{ backgroundColor: "#0a3d62", color: "#fff" }}>
          <tr>
            <th>م</th>
            <th>الاسم الرباعي</th>
            <th>الرقم العسكري</th>
            <th>الرتبة</th>
            <th>الفرع</th>
            <th>المدينة</th>
            <th>رقم الهاتف</th>
            <th>الإجراءات</th>
          </tr>
        </thead>
        <tbody>
          {personnel.length === 0 ? (
            <tr>
              <td colSpan="8" style={{ color: "gray" }}>
                لا توجد بيانات حالياً
              </td>
            </tr>
          ) : (
            personnel.map((p, index) => (
              <tr key={p.id}>
                <td>{index + 1}</td>
                <td>{p.full_name}</td>
                <td>{p.military_number}</td>
                <td>{p.rank}</td>
                <td>{p.branch}</td>
                <td>{p.city}</td>
                <td>{p.phone}</td>
                <td>
                  <button
                    onClick={() => alert("قيد التطوير: تعديل السجل")}
                    style={{
                      backgroundColor: "#27ae60",
                      color: "#fff",
                      border: "none",
                      padding: "5px 10px",
                      marginRight: "5px",
                      cursor: "pointer",
                    }}
                  >
                    تعديل
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    style={{
                      backgroundColor: "#c0392b",
                      color: "#fff",
                      border: "none",
                      padding: "5px 10px",
                      cursor: "pointer",
                    }}
                  >
                    حذف
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PersonnelList;
