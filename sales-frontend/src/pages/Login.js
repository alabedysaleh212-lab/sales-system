// src/pages/Login.js
import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../UserContext"; // تأكد أن الملف موجود
import "./Login.css";
import logo from "../assets/military-logo.png"; // تأكد من المسار

function Login() {
  const { setUser } = useContext(UserContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [circles, setCircles] = useState([]);

  useEffect(() => {
    const temp = [];
    for (let i = 0; i < 15; i++) {
      temp.push({
        top: Math.random() * 100 + "%",
        left: Math.random() * 100 + "%",
        size: Math.random() * 100 + 50 + "px",
        delay: Math.random() * 20 + "s",
      });
    }
    setCircles(temp);
  }, []);

  const handleLogin = () => {
    if (username === "admin" && password === "1234") {
      setUser({ username });
      navigate("/dashboard"); // بعد تسجيل الدخول انتقل للوحة التحكم
    } else {
      alert("خطأ في اسم المستخدم أو كلمة المرور");
    }
  };

  return (
    <div className="login-background">
      {circles.map((circle, idx) => (
        <div
          key={idx}
          className="circle"
          style={{
            top: circle.top,
            left: circle.left,
            width: circle.size,
            height: circle.size,
            animationDelay: circle.delay,
          }}
        />
      ))}

      <div className="login-container">
        <img src={logo} alt="شعار المنظومة" className="login-logo" />
        <div className="neon-logo">منظومة القوة العمومية</div>
        <div className="system-title">النظام الرسمي لإدارة البيانات</div>

        <div className="input-group">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder=" "
          />
          <label>اسم المستخدم</label>
        </div>

        <div className="input-group">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder=" "
          />
          <label>كلمة المرور</label>
        </div>

        <button onClick={handleLogin} className="login-btn">
          دخول
        </button>
      </div>
    </div>
  );
}

export default Login;
