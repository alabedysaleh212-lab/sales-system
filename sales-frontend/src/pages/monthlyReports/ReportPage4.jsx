// src/pages/monthlyReports/ReportPage3.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./reportStyles.css";

export default function ReportPage3({ data, setData }) {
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

  // ضمان وجود كائنات حتى لو كانت undefined
  const promoOfficers = data.promoOfficers || {};
  const promoNcos = data.promoNcos || {};
  const promoStaff = data.promoStaff || {};

  const transferOfficers = data.transferOfficers || {};
  const transferNcos = data.transferNcos || {};
  const transferStaff = data.transferStaff || {};

  return (
    <div className="report-page">
      <h2 className="report-title">بيان المتغيّرات – ثانياً: الترقيات / ثالثاً: النقل</h2>

      {/* ================== ثانياً: الترقيات ================== */}
      <section className="table-section">
        <h3 className="table-title">ثانياً / الترقيات</h3>

        {/* 1) الضباط */}
        <h4 className="sub-title">1/ الضباط</h4>
        <table className="report-table">
          <thead>
            <tr>
              <th>العدد</th>
              <th>ملازم</th>
              <th>ملازم أول</th>
              <th>نقيب</th>
              <th>رائد</th>
              <th>مقدم</th>
              <th>عقيد</th>
              <th>عميد</th>
              <th>لواء</th>
              <th>المجموع</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>العدد</td>
              <td>
                <input
                  type="number"
                  value={promoOfficers.molazem || ""}
                  onChange={(e) =>
                    handleChange("promoOfficers", "molazem", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={promoOfficers.molazem1 || ""}
                  onChange={(e) =>
                    handleChange("promoOfficers", "molazem1", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={promoOfficers.naqeeb || ""}
                  onChange={(e) =>
                    handleChange("promoOfficers", "naqeeb", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={promoOfficers.raed || ""}
                  onChange={(e) =>
                    handleChange("promoOfficers", "raed", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={promoOfficers.moqadam || ""}
                  onChange={(e) =>
                    handleChange("promoOfficers", "moqadam", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={promoOfficers.aqeed || ""}
                  onChange={(e) =>
                    handleChange("promoOfficers", "aqeed", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={promoOfficers.ameed || ""}
                  onChange={(e) =>
                    handleChange("promoOfficers", "ameed", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={promoOfficers.liwa || ""}
                  onChange={(e) =>
                    handleChange("promoOfficers", "liwa", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={promoOfficers.total || ""}
                  onChange={(e) =>
                    handleChange("promoOfficers", "total", e.target.value)
                  }
                />
              </td>
            </tr>
          </tbody>
        </table>

        {/* 2) ضباط الصف والأفراد */}
        <h4 className="sub-title">2/ ضباط الصف والأفراد</h4>
        <table className="report-table">
          <thead>
            <tr>
              <th>العدد</th>
              <th>شرطي</th>
              <th>نائب عريف</th>
              <th>عريف</th>
              <th>رئيس عرفاء</th>
              <th>رئيس عرفاء أول</th>
              <th>مساعد ضابط</th>
              <th>مساعد ضابط أول</th>
              <th>نائب ضابط</th>
              <th>المجموع</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>العدد</td>
              <td>
                <input
                  type="number"
                  value={promoNcos.shurti || ""}
                  onChange={(e) =>
                    handleChange("promoNcos", "shurti", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={promoNcos.naeb_areef || ""}
                  onChange={(e) =>
                    handleChange("promoNcos", "naeb_areef", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={promoNcos.areef || ""}
                  onChange={(e) =>
                    handleChange("promoNcos", "areef", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={promoNcos.raees_orefaa || ""}
                  onChange={(e) =>
                    handleChange("promoNcos", "raees_orefaa", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={promoNcos.raees_orefaa1 || ""}
                  onChange={(e) =>
                    handleChange("promoNcos", "raees_orefaa1", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={promoNcos.mosaed || ""}
                  onChange={(e) =>
                    handleChange("promoNcos", "mosaed", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={promoNcos.mosaed1 || ""}
                  onChange={(e) =>
                    handleChange("promoNcos", "mosaed1", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={promoNcos.naeb_dabet || ""}
                  onChange={(e) =>
                    handleChange("promoNcos", "naeb_dabet", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={promoNcos.total || ""}
                  onChange={(e) =>
                    handleChange("promoNcos", "total", e.target.value)
                  }
                />
              </td>
            </tr>
          </tbody>
        </table>

        {/* 3) الموظفين */}
        <h4 className="sub-title">3/ الموظفين</h4>
        <table className="report-table">
          <thead>
            <tr>
              <th>الدرجة</th>
              <th>8/د</th>
              <th>9/د</th>
              <th>10/د</th>
              <th>11/د</th>
              <th>12/د</th>
              <th>13/د</th>
              <th>14/د</th>
              <th>15/د</th>
              <th>16/د</th>
              <th>المجموع</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>العدد</td>
              {Array.from({ length: 8 }).map((_, idx) => (
                <td key={idx}>
                  <input
                    type="number"
                    value={promoStaff[`grade_${idx + 8}`] || ""}
                    onChange={(e) =>
                      handleChange(
                        "promoStaff",
                        `grade_${idx + 8}`,
                        e.target.value
                      )
                    }
                  />
                </td>
              ))}
              <td>
                <input
                  type="number"
                  value={promoStaff.total || ""}
                  onChange={(e) =>
                    handleChange("promoStaff", "total", e.target.value)
                  }
                />
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* ================== ثالثاً: النقل ================== */}
      <section className="table-section">
        <h3 className="table-title">ثالثاً / النقل</h3>

        {/* 1) الضباط */}
        <h4 className="sub-title">1/ الضباط</h4>
        <table className="report-table">
          <thead>
            <tr>
              <th>العدد</th>
              <th>ملازم</th>
              <th>ملازم أول</th>
              <th>نقيب</th>
              <th>رائد</th>
              <th>مقدم</th>
              <th>عقيد</th>
              <th>عميد</th>
              <th>لواء</th>
              <th>المجموع</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>العدد</td>
              <td>
                <input
                  type="number"
                  value={transferOfficers.molazem || ""}
                  onChange={(e) =>
                    handleChange("transferOfficers", "molazem", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={transferOfficers.molazem1 || ""}
                  onChange={(e) =>
                    handleChange(
                      "transferOfficers",
                      "molazem1",
                      e.target.value
                    )
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={transferOfficers.naqeeb || ""}
                  onChange={(e) =>
                    handleChange("transferOfficers", "naqeeb", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={transferOfficers.raed || ""}
                  onChange={(e) =>
                    handleChange("transferOfficers", "raed", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={transferOfficers.moqadam || ""}
                  onChange={(e) =>
                    handleChange("transferOfficers", "moqadam", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={transferOfficers.aqeed || ""}
                  onChange={(e) =>
                    handleChange("transferOfficers", "aqeed", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={transferOfficers.ameed || ""}
                  onChange={(e) =>
                    handleChange("transferOfficers", "ameed", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={transferOfficers.liwa || ""}
                  onChange={(e) =>
                    handleChange("transferOfficers", "liwa", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={transferOfficers.total || ""}
                  onChange={(e) =>
                    handleChange("transferOfficers", "total", e.target.value)
                  }
                />
              </td>
            </tr>
          </tbody>
        </table>

        {/* 2) ضباط الصف والأفراد */}
        <h4 className="sub-title">2/ ضباط الصف والأفراد</h4>
        <table className="report-table">
          <thead>
            <tr>
              <th>العدد</th>
              <th>شرطي</th>
              <th>نائب عريف</th>
              <th>عريف</th>
              <th>رئيس عرفاء</th>
              <th>رئيس عرفاء أول</th>
              <th>مساعد ضابط</th>
              <th>مساعد ضابط أول</th>
              <th>نائب ضابط</th>
              <th>المجموع</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>العدد</td>
              <td>
                <input
                  type="number"
                  value={transferNcos.shurti || ""}
                  onChange={(e) =>
                    handleChange("transferNcos", "shurti", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={transferNcos.naeb_areef || ""}
                  onChange={(e) =>
                    handleChange(
                      "transferNcos",
                      "naeb_areef",
                      e.target.value
                    )
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={transferNcos.areef || ""}
                  onChange={(e) =>
                    handleChange("transferNcos", "areef", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={transferNcos.raees_orefaa || ""}
                  onChange={(e) =>
                    handleChange(
                      "transferNcos",
                      "raees_orefaa",
                      e.target.value
                    )
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={transferNcos.raees_orefaa1 || ""}
                  onChange={(e) =>
                    handleChange(
                      "transferNcos",
                      "raees_orefaa1",
                      e.target.value
                    )
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={transferNcos.mosaed || ""}
                  onChange={(e) =>
                    handleChange("transferNcos", "mosaed", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={transferNcos.mosaed1 || ""}
                  onChange={(e) =>
                    handleChange("transferNcos", "mosaed1", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={transferNcos.naeb_dabet || ""}
                  onChange={(e) =>
                    handleChange(
                      "transferNcos",
                      "naeb_dabet",
                      e.target.value
                    )
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={transferNcos.total || ""}
                  onChange={(e) =>
                    handleChange("transferNcos", "total", e.target.value)
                  }
                />
              </td>
            </tr>
          </tbody>
        </table>

        {/* 3) الموظفين */}
        <h4 className="sub-title">3/ الموظفين</h4>
        <table className="report-table">
          <thead>
            <tr>
              <th>الدرجة</th>
              <th>8/د</th>
              <th>9/د</th>
              <th>10/د</th>
              <th>11/د</th>
              <th>12/د</th>
              <th>13/د</th>
              <th>14/د</th>
              <th>15/د</th>
              <th>16/د</th>
              <th>المجموع</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>العدد</td>
              {Array.from({ length: 8 }).map((_, idx) => (
                <td key={idx}>
                  <input
                    type="number"
                    value={transferStaff[`grade_${idx + 8}`] || ""}
                    onChange={(e) =>
                      handleChange(
                        "transferStaff",
                        `grade_${idx + 8}`,
                        e.target.value
                      )
                    }
                  />
                </td>
              ))}
              <td>
                <input
                  type="number"
                  value={transferStaff.total || ""}
                  onChange={(e) =>
                    handleChange("transferStaff", "total", e.target.value)
                  }
                />
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* أزرار التنقّل بين الصفحات */}
      <div className="nav-buttons">
        <button
          className="btn-back"
          onClick={() => navigate("/monthly-reports/main/page2")}
        >
          ⬅ الصفحة السابقة
        </button>
        <button
          className="btn-next"
          onClick={() => navigate("/monthly-reports/main/page4")}
        >
          الصفحة التالية ➡
        </button>
      </div>
    </div>
  );
}
