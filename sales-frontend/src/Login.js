import React, { useState } from "react";
import "./Login.css";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "1234") {
      onLogin();
    } else {
      alert("⚠️ اسم المستخدم أو كلمة المرور غير صحيحة");
    }
  };

  return (
    <div className="login-container">
      <div className="neon-logo">⚡ Public Force System ⚡</div>
      <h2>تسجيل الدخول</h2>

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <input
            type="text"
            required
            placeholder=" "
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <label>اسم المستخدم</label>
        </div>

        <div className="input-group">
          <input
            type="password"
            required
            placeholder=" "
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <label>كلمة المرور</label>
        </div>

        <button type="submit" className="login-btn">دخول</button>
      </form>
    </div>
  );
}

export default Login;
