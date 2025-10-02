import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./DoctorLogin.css";

export default function DoctorLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username && password) {
      navigate("/doctor-dashboard", { state: { username } });
    } else {
      alert("Enter credentials");
    }
  };

  return (
    <div className="login-container">
    <form onSubmit={handleLogin} className="login-form">
      <h2>Doctor Login</h2>
      <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" /><br /><br />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" /><br /><br />
      <button type="submit">Login</button>
    </form>
    </div>
  );
}
