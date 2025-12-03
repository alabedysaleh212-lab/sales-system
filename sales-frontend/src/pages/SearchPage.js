// src/pages/SearchPage.js
import React, { useState, useMemo, useEffect } from "react";
import "./SearchPage.css";
import EmployeeCard from "../components/EmployeeCard";
import { useNavigate } from "react-router-dom";

// ======= تحويل Buffer إلى Base64 =======
function bufferToBase64(bufferObj) {
  if (!bufferObj || !bufferObj.data) return null;
  try {
    const bytes = bufferObj.data;
    let binary = "";
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary);
  } catch (e) {
    return null;
  }
}

// ======= تجهيز رابط الصورة =======
function resolvePhotoSrc(photo) {
  if (!photo) return null;

  if (typeof photo === "string") {
    if (photo.startsWith("data:image")) return photo;
    if (photo.startsWith("http")) return photo;
    return `http://localhost:5000/uploads/${photo}`;
  }

  if (photo?.data) {
    const base64 = bufferToBase64(photo);
    return base64 ? `data:image/jpeg;base64,${base64}` : null;
  }

  return null;
}

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);
  const [selectedPerson, setSelectedPerson] = useState(null);

  // فلاتر
  const [branchFilter, setBranchFilter] = useState("");
  const [rankFilter, setRankFilter] = useState("");
  const [classificationFilter, setClassificationFilter] = useState("");

  const navigate = useNavigate();

  // ======= Live Search =======
  useEffect(() => {
    if (searchTerm.trim().length < 2) return;
    const delay = setTimeout(() => handleSearch(), 350);
    return () => clearTimeout(delay);
  }, [searchTerm]);

  // ======= تنفيذ البحث =======
  const handleSearch = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/employees/search?query=${encodeURIComponent(searchTerm)}`
      );
      const data = await res.json();
      if (!res.ok) return;
      setResults(data || []);
    } catch (e) {}
  };

  // ======= حذف =======
  const handleDelete = async (id) => {
    if (!window.confirm("هل تريد حذف هذا السجل؟")) return;

    try {
      await fetch(`http://localhost:5000/api/employees/${id}`, {
        method: "DELETE",
      });

      setResults(results.filter((r) => r.id !== id));
    } catch (err) {}
  };

  // ======= عرض بطاقة =======
  const handleViewCard = (person) => {
    const photoUrl = resolvePhotoSrc(person.photo);
    setSelectedPerson({ ...person, photoUrl });
  };

  // ======= فتح صفحة البيانات =======
  const handleOpenProfilePage = (person) => {
    navigate(`/employee/${person.id}`);
  };

  // ======= تهيئة بيانات الفلاتر =======
  const uniqueBranches = useMemo(
    () => [...new Set(results.map((r) => r.branch).filter(Boolean))],
    [results]
  );

  const uniqueRanks = useMemo(
    () => [...new Set(results.map((r) => r.rank_title).filter(Boolean))],
    [results]
  );

  const uniqueClassifications = useMemo(
    () => [...new Set(results.map((r) => r.classification).filter(Boolean))],
    [results]
  );

  // ======= تطبيق الفلاتر =======
  const filteredResults = useMemo(() => {
    return results.filter((p) => {
      if (branchFilter && p.branch !== branchFilter) return false;
      if (rankFilter && p.rank_title !== rankFilter) return false;
      if (classificationFilter && p.classification !== classificationFilter)
        return false;
      return true;
    });
  }, [results, branchFilter, rankFilter, classificationFilter]);

  // ======= تصدير Excel =======
  const handleExportCSV = () => {
    if (!filteredResults.length) return alert("لا توجد بيانات لتصديرها");

    const headers = [
      "ID",
      "الاسم",
      "الرقم العسكري",
      "الرتبة",
      "الفرع",
      "التصنيف",
      "الرقم الوطني",
      "الهاتف",
    ];

    const rows = filteredResults.map((p) => [
      p.id,
      p.full_name,
      p.military_number,
      p.rank_title,
      p.branch,
      p.classification,
      p.national_id,
      p.phone,
    ]);

    const csv =
      "\uFEFF" +
      [headers, ...rows].map((row) => row.join(",")).join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "search_results.csv";
    a.click();
  };

  return (
    <div className="search-page">

      {/* زر الرجوع */}
      <button className="btn-back-search" onClick={() => navigate(-1)}>
        ⬅ رجوع
      </button>

      {/* عنوان */}
      <h2 className="title">🔍 البحث عن بيانات القوة العمومية</h2>

      {/* إحصائيات */}
      <div className="stats-bar">
        <p>📊 عدد النتائج: {filteredResults.length}</p>
        <p>🏛 عدد الفروع: {uniqueBranches.length}</p>
        <p>🎖 عدد الرتب: {uniqueRanks.length}</p>
        <p>📌 التصنيفات: {uniqueClassifications.length}</p>
      </div>

      {/* شريط أدوات البحث */}
      <div className="search-toolbar">

        {/* مربع البحث */}
        <div className="search-box">
          <input
            type="text"
            placeholder="اكتب الاسم أو الرقم العسكري..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="btn-modern-search" onClick={handleSearch}>
            🔎 بحث
          </button>
        </div>

        {/* الفلاتر */}
        <div className="filters">
          <select value={branchFilter} onChange={(e) => setBranchFilter(e.target.value)}>
            <option value="">كل الفروع</option>
            {uniqueBranches.map((b) => <option key={b}>{b}</option>)}
          </select>

          <select value={rankFilter} onChange={(e) => setRankFilter(e.target.value)}>
            <option value="">كل الرتب</option>
            {uniqueRanks.map((r) => <option key={r}>{r}</option>)}
          </select>

          <select value={classificationFilter} onChange={(e) => setClassificationFilter(e.target.value)}>
            <option value="">كل التصنيفات</option>
            {uniqueClassifications.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        {/* أزرار */}
        <div className="actions">
          <button onClick={handleExportCSV}>📥 Excel</button>
        </div>
      </div>

      {/* جدول النتائج */}
      <table className="results-table">
        <thead>
          <tr>
            <th>الصورة</th>
            <th>الاسم</th>
            <th>الرقم العسكري</th>
            <th>الرتبة</th>
            <th>الفرع</th>
            <th>العمليات</th>
          </tr>
        </thead>

        <tbody>
          {filteredResults.map((person) => {
            const photoSrc = resolvePhotoSrc(person.photo);

            return (
              <tr key={person.id}>
                <td>
                  {photoSrc ? (
                    <img src={photoSrc} className="result-photo" />
                  ) : (
                    <div className="no-photo">لا توجد صورة</div>
                  )}
                </td>

                <td>{person.full_name}</td>
                <td>{person.military_number}</td>
                <td>{person.rank_title}</td>
                <td>{person.branch}</td>

                <td className="actions-col">
                  <button onClick={() => handleViewCard(person)}>🪪 بطاقة</button>
                  <button onClick={() => handleOpenProfilePage(person)}>📄 فتح</button>

                  {/* زر التعديل الآن يعمل بالكامل */}
                  <button onClick={() => navigate(`/edit/${person.id}`)}>✏ تعديل</button>

                  <button onClick={() => handleDelete(person.id)}>🗑 حذف</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* بطاقة العرض */}
      {selectedPerson && (
        <EmployeeCard
          data={selectedPerson}
          onClose={() => setSelectedPerson(null)}
        />
      )}
    </div>
  );
}
