// src/pages/SearchPage.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./SearchPage.css"; // سنقوم بإنشاء هذا الملف بعد قليل

function SearchPage() {
    const navigate = useNavigate();
    const [personnel, setPersonnel] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        // جلب البيانات من الخادم
        fetch("http://localhost:4000/api/personnel")
            .then((res) => res.json())
            .then((data) => setPersonnel(data))
            .catch((err) => console.error("Error fetching data:", err));
    }, []);

    // فلترة البيانات بناءً على البحث
    const filteredPersonnel = personnel.filter(p => 
        (p.full_name && p.full_name.includes(searchTerm)) ||
        (p.military_number && p.military_number.includes(searchTerm)) ||
        (p.national_id && p.national_id.includes(searchTerm))
    );

    return (
        <div className="search-page-container">
            <h2 className="search-title">🔍 البحث في سجلات الأفراد</h2>
            <input
                type="text"
                placeholder="ابحث بالاسم، الرقم العسكري، أو الرقم الوطني..."
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="table-wrapper">
                <table className="personnel-table">
                    <thead>
                        <tr>
                            <th>الاسم الكامل</th>
                            <th>الرقم العسكري</th>
                            <th>الرتبة</th>
                            <th>الفرع</th>
                            <th>الصورة</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredPersonnel.length > 0 ? (
                            filteredPersonnel.map((person) => (
                                <tr key={person.id}>
                                    <td>{person.full_name}</td>
                                    <td>{person.military_number}</td>
                                    <td>{person.rank}</td>
                                    <td>{person.branch}</td>
                                    <td>
                                        {person.photo_path && (
                                            <img 
                                                src={`http://localhost:4000/${person.photo_path}`} 
                                                alt="صورة" 
                                                className="personnel-photo"
                                            />
                                        )}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5">لا توجد بيانات مطابقة للبحث</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            <button className="btn-back" onClick={() => navigate("/main")}>🔙 رجوع</button>
        </div>
    );
}

export default SearchPage;