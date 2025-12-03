// src/MainSystem.js
import React, { useState } from "react";
import "./MainSystem.css";

function MainSystem() {
  const [activeSection, setActiveSection] = useState("home");

  const renderSection = () => {
    switch (activeSection) {
      case "forces":
        return <h2>📋 القوة العمومية</h2>;
      case "input":
        return <h2>📝 إدخال البيانات</h2>;
      case "search":
        return <h2>🔍 البحث في النظام</h2>;
      default:
        return <h2>مرحبًا بك في منظومة القوة العمومية</h2>;
    }
  };

  return (
    <div className="main-system">
      <aside className="sidebar">
        <h3>القائمة</h3>
        <ul>
          <li onClick={() => setActiveSection("forces")}>القوة العمومية</li>
          <li onClick={() => setActiveSection("input")}>الإدخال</li>
          <li onClick={() => setActiveSection("search")}>البحث</li>
        </ul>
      </aside>

      <main className="content-area">{renderSection()}</main>
    </div>
  );
}

export default MainSystem;
