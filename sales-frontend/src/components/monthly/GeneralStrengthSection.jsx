import React from "react";
import "./reportTables.css";

export default function GeneralStrengthSection({ value, onChange }) {
  // تحديث قيمة حقل
  const updateField = (section, rank, newVal) => {
    const updated = { ...value };
    updated.human[section][rank] = newVal;
    onChange(updated);
  };

  return (
    <div className="report-section">

      {/* ====================== جدول الضباط ====================== */}
      <h3 className="table-title">الضباط</h3>

      <table className="report-table">
        <thead>
          <tr>
            <th>الرتبة</th>
            <th>العدد</th>
            <th>ملاحظات</th>
          </tr>
        </thead>

        <tbody>
          {[
            "لواء",
            "عميد",
            "عقيد",
            "مقدم",
            "رائد",
            "نقيب",
            "ملازم أول",
            "ملازم"
          ].map((rank) => (
            <tr key={rank}>
              <td>{rank}</td>

              <td>
                <input
                  type="number"
                  value={value.human.officers[rank] || ""}
                  onChange={(e) =>
                    updateField("officers", rank, e.target.value)
                  }
                />
              </td>

              <td>
                <input
                  type="text"
                  value={value.human.officers[rank + "_note"] || ""}
                  onChange={(e) =>
                    updateField("officers", rank + "_note", e.target.value)
                  }
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ====================== جدول ضباط الصف ====================== */}
      <h3 className="table-title">ضباط الصف والأفراد</h3>

      <table className="report-table">
        <thead>
          <tr>
            <th>الفئة</th>
            <th>العدد</th>
            <th>ملاحظات</th>
          </tr>
        </thead>

        <tbody>
          {["رئيس عرفاء", "عريف أول", "عريف", "جندي"].map((rank) => (
            <tr key={rank}>
              <td>{rank}</td>

              <td>
                <input
                  type="number"
                  value={value.human.nco[rank] || ""}
                  onChange={(e) =>
                    updateField("nco", rank, e.target.value)
                  }
                />
              </td>

              <td>
                <input
                  type="text"
                  value={value.human.nco[rank + "_note"] || ""}
                  onChange={(e) =>
                    updateField("nco", rank + "_note", e.target.value)
                  }
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ====================== جدول الموظفين ====================== */}
      <h3 className="table-title">الموظفين (الدرجات)</h3>

      <table className="report-table">
        <thead>
          <tr>
            <th>الدرجة</th>
            <th>العدد</th>
            <th>ملاحظات</th>
          </tr>
        </thead>

        <tbody>
          {[
            "8/د",
            "9/د",
            "10/د",
            "11/د",
            "12/د",
            "13/د",
            "14/د",
            "15/د",
            "16/د"
          ].map((rank) => (
            <tr key={rank}>
              <td>{rank}</td>

              <td>
                <input
                  type="number"
                  value={value.human.employees[rank] || ""}
                  onChange={(e) =>
                    updateField("employees", rank, e.target.value)
                  }
                />
              </td>

              <td>
                <input
                  type="text"
                  value={value.human.employees[rank + "_note"] || ""}
                  onChange={(e) =>
                    updateField("employees", rank + "_note", e.target.value)
                  }
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}
