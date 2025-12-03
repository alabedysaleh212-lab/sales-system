import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../UserContext";
import "./HomePage.css"; 
import logo from "../assets/military-logo.png";

function HomePage() {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="home-container">
        <div className="overlay">
          <div className="content">
            <img src={logo} alt="شعار القوة العمومية" className="logo" />
            <h1>منظومة بيانات القوة العمومية</h1>
            <h2>النظام الرسمي لإدارة وتسجيل بيانات القوة العمومية</h2>
            <button onClick={() => navigate("/login")} className="enter-btn">
              دخول النظام
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <h1>مرحباً، {user.username}</h1>
      <p>يمكنك الآن إدارة بيانات القوة العمومية.</p>
    </div>
  );
}

export default HomePage;
