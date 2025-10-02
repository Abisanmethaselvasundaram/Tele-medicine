// routes/PatientLogin.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './PatientLogin.css';
export default function PatientLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username && password) {
      // On successful login, redirect to patient dashboard
      navigate("/patient-dashboard", { state: { username } });
    } else {
      alert("Please enter both username and password");
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleLogin} className="login-form">
        <h2 className="login-title">Patient Login</h2>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="login-input"
        /><br /><br />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="login-input"
        /><br /><br />
        <button type="submit" className="login-button">
          Login
        </button>
      </form>
    </div>
  );
}
