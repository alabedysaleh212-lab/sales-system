// src/pages/monthlyReports/ReportPage1.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./reportStyles.css";

export default function ReportPage1({ data, setData }) {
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

  const officers = data.officers || {};
  const ncos = data.ncos || {};
  const staff = data.staff || {};

  const sum = (...vals) =>
    vals.reduce((acc, v) => acc + (Number(v || 0) || 0), 0);

  const officersTotal = sum(
    officers.liwa,
    officers.ameed,
    officers.aqeed,
    officers.moqadam,
    officers.raed,
    officers.nakeeb,
    officers.mulazemAwwal,
    officers.mulazem
  );

  const ncosTotal = sum(
    ncos.shurti,
    ncos.naebAreef,
    ncos.areef,
    ncos.raeesArafa,
    ncos.raeesArafaAwal
  );

  const staffTotal = sum(
    staff.daraga8,
    staff.daraga9,
    staff.daraga10,
    staff.daraga11,
    staff.daraga12,
    staff.daraga13,
    staff.daraga14,
    staff.daraga15,
    staff.daraga16
  );

  return (
    <div className="report-wrapper">
      <div className="report-shell">
        {/* ===== رأس الصفحة مع زر الرجوع ===== */}
        <div className="report-top-bar">
          <button
            className="btn-back"
            onClick={() => navigate("/monthly-reports")}
          >
            ⬅ رجوع
          </button>

          <div className="form-header-center">
            <div className="form-main-title">النموذج الموحد للترجيعات الشهرية</div>
            <div className="form-subtitle">
              تفصيل القوة العمومية – البند الأول / القوة البشرية
            </div>
          </div>

          {/* فراغ بسيط لموازنة الـ flex */}
          <div style={{ width: 80 }} />
        </div>

        <div className="blue-line" />

        {/* ===== محتوى الصفحة ===== */}
        <div className="report-page-inner">
          {/* 1️⃣ الضباط */}
          <div className="table-section">
            <h3 className="table-title">1 / الضباط</h3>
            <table className="report-table">
              <thead>
                <tr>
                  <th>المجموع</th>
                  <th>ملازم</th>
                  <th>ملازم أول</th>
                  <th>نقيب</th>
                  <th>رائد</th>
                  <th>مقدم</th>
                  <th>عقيد</th>
                  <th>عميد</th>
                  <th>لواء</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{officersTotal}</td>
                  <td>
                    <input
                      type="number"
                      value={officers.mulazem || ""}
                      onChange={(e) =>
                        handleChange("officers", "mulazem", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={officers.mulazemAwwal || ""}
                      onChange={(e) =>
                        handleChange(
                          "officers",
                          "mulazemAwwal",
                          e.target.value
                        )
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={officers.nakeeb || ""}
                      onChange={(e) =>
                        handleChange("officers", "nakeeb", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={officers.raed || ""}
                      onChange={(e) =>
                        handleChange("officers", "raed", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={officers.moqadam || ""}
                      onChange={(e) =>
                        handleChange("officers", "moqadam", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={officers.aqeed || ""}
                      onChange={(e) =>
                        handleChange("officers", "aqeed", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={officers.ameed || ""}
                      onChange={(e) =>
                        handleChange("officers", "ameed", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={officers.liwa || ""}
                      onChange={(e) =>
                        handleChange("officers", "liwa", e.target.value)
                      }
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 2️⃣ ضباط الصف والأفراد */}
          <div className="table-section">
            <h3 className="table-title">2 / ضباط الصف والأفراد</h3>
            <table className="report-table">
              <thead>
                <tr>
                  <th>المجموع</th>
                  <th>شرطي</th>
                  <th>نائب عريف</th>
                  <th>عريف</th>
                  <th>رئيس عرفاء</th>
                  <th>رئيس عرفاء أول</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{ncosTotal}</td>
                  <td>
                    <input
                      type="number"
                      value={ncos.shurti || ""}
                      onChange={(e) =>
                        handleChange("ncos", "shurti", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={ncos.naebAreef || ""}
                      onChange={(e) =>
                        handleChange("ncos", "naebAreef", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={ncos.areef || ""}
                      onChange={(e) =>
                        handleChange("ncos", "areef", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={ncos.raeesArafa || ""}
                      onChange={(e) =>
                        handleChange("ncos", "raeesArafa", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={ncos.raeesArafaAwal || ""}
                      onChange={(e) =>
                        handleChange("ncos", "raeesArafaAwal", e.target.value)
                      }
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 3️⃣ الموظفين (درجات 8/د إلى 16/د) */}
          <div className="table-section">
            <h3 className="table-title">3 / الموظفين</h3>
            <table className="report-table">
              <thead>
                <tr>
                  <th>المجموع</th>
                  <th>8/د</th>
                  <th>9/د</th>
                  <th>10/د</th>
                  <th>11/د</th>
                  <th>12/د</th>
                  <th>13/د</th>
                  <th>14/د</th>
                  <th>15/د</th>
                  <th>16/د</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{staffTotal}</td>
                  {[
                    "daraga8",
                    "daraga9",
                    "daraga10",
                    "daraga11",
                    "daraga12",
                    "daraga13",
                    "daraga14",
                    "daraga15",
                    "daraga16",
                  ].map((key) => (
                    <td key={key}>
                      <input
                        type="number"
                        value={staff[key] || ""}
                        onChange={(e) =>
                          handleChange("staff", key, e.target.value)
                        }
                      />
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* ===== ذيل الصفحة: حفظ + المؤشر + التالي ===== */}
        <div className="page-footer-nav">
          <button
            className="btn-save"
            onClick={() => console.log("حفظ مؤقت للبيانات", data)}
          >
            💾 حفظ مؤقت
          </button>

          <div className="page-indicator">الصفحة 1 من 21</div>

          <button
            className="btn-next"
            onClick={() => navigate("/monthly-reports/main/page2")}
          >
            التالي ⬅
          </button>
        </div>
      </div>
    </div>
  );
}
