// src/pages/monthlyReports/ReportPage2.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./reportStyles.css";

export default function ReportPage2({ data, setData }) {
  const navigate = useNavigate();

  const handleChange = (section, field, value) => {
    setData((prev) => ({
      ...prev,
      [section]: {
        ...(prev[section] || {}),
        [field]: value,
      },
    }));
  };

  const mainForce = data.mainForce || {};
  const attachedForce = data.attachedForce || {};

  return (
    <div className="report-page">

      <h2 className="report-title">التقرير الشهري — قوة الجهاز والملحقين</h2>

      {/* ----------- قوة الجهاز ----------- */}
      <div className="section-box">
        <h3 className="table-title">أولاً: قوة الجهاز</h3>

        <div className="grid-4">
          <div className="input-group">
            <label>الإجمالي العام للقوة</label>
            <input
              type="number"
              value={mainForce.total || ""}
              onChange={(e) =>
                handleChange("mainForce", "total", e.target.value)
              }
            />
          </div>

          <div className="input-group">
            <label>الضباط</label>
            <input
              type="number"
              value={mainForce.officers || ""}
              onChange={(e) =>
                handleChange("mainForce", "officers", e.target.value)
              }
            />
          </div>

          <div className="input-group">
            <label>ضباط صف</label>
            <input
              type="number"
              value={mainForce.ncos || ""}
              onChange={(e) =>
                handleChange("mainForce", "ncos", e.target.value)
              }
            />
          </div>

          <div className="input-group">
            <label>جنود</label>
            <input
              type="number"
              value={mainForce.soldiers || ""}
              onChange={(e) =>
                handleChange("mainForce", "soldiers", e.target.value)
              }
            />
          </div>
        </div>

        <div className="input-group">
          <label>ملاحظات عن قوة الجهاز</label>
          <textarea
            rows="2"
            value={mainForce.notes || ""}
            onChange={(e) =>
              handleChange("mainForce", "notes", e.target.value)
            }
          ></textarea>
        </div>
      </div>

      {/* ----------- الملحقين بالجهاز ----------- */}
      <div className="section-box">
        <h3 className="table-title">ثانياً: الملحقين بالجهاز</h3>

        <div className="grid-3">
          <div className="input-group">
            <label>الضباط الملحقين</label>
            <input
              type="number"
              value={attachedForce.officers || ""}
              onChange={(e) =>
                handleChange("attachedForce", "officers", e.target.value)
              }
            />
          </div>

          <div className="input-group">
            <label>ضباط صف ملحقين</label>
            <input
              type="number"
              value={attachedForce.ncos || ""}
              onChange={(e) =>
                handleChange("attachedForce", "ncos", e.target.value)
              }
            />
          </div>

          <div className="input-group">
            <label>جنود ملحقين</label>
            <input
              type="number"
              value={attachedForce.soldiers || ""}
              onChange={(e) =>
                handleChange("attachedForce", "soldiers", e.target.value)
              }
            />
          </div>
        </div>

        <div className="input-group">
          <label>ملاحظات عن الملحقين</label>
          <textarea
            rows="2"
            value={attachedForce.notes || ""}
            onChange={(e) =>
              handleChange("attachedForce", "notes", e.target.value)
            }
          ></textarea>
        </div>
      </div>

      {/* ----------- أزرار التنقل ----------- */}
      <div className="page-navigation">
        <button
          className="btn-prev"
          onClick={() => navigate("/monthly-reports/main/page1")}
        >
          ⬅ السابق
        </button>

        <button
          className="btn-next"
          onClick={() => navigate("/monthly-reports/main/page3")}
        >
          التالي ➡
        </button>
      </div>
    </div>
  );
}
