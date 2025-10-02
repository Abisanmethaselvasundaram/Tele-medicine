// routes/About.js
import React from "react";
import "./About.css";

export default function About() {
  return (
    <div className="about-container">
      <h1 className="title">About TeleDoc</h1>
      <p className="intro">
        TeleDoc is a modern telemedicine platform connecting patients with certified doctors
        through secure video consultations. Our mission is to make healthcare accessible from
        anywhere, anytime.
      </p>

      <div className="card">
        <h2 className="section-title"> Our Vision</h2>
        <p>
          We believe healthcare should be convenient, efficient, and inclusive. Our vision is to
          break down barriers to medical access by leveraging technology to bring doctors and
          patients together — regardless of location.
        </p>
      </div>

      <div className="card">
        <h2 className="section-title"> Why Choose Us?</h2>
        <ul className="bullet-list">
          <li> Instant access to certified specialists</li>
          <li> Secure and encrypted video consultations</li>
          <li> User-friendly platform for all users</li>
          <li> 24/7 support and appointment scheduling</li>
          <li> Affordable and transparent pricing</li>
        </ul>
      </div>

      <div className="card">
        <h2 className="section-title">Technology We Use</h2>
        <ul className="bullet-list">
          <li>React.js for fast and responsive UI</li>
          <li>WebRTC for seamless video communication</li>
          <li>Node.js & Express for backend services</li>
        </ul>
      </div>

      <div className="card">
        <h2 className="section-title">Our Team</h2>
        <ul className="team-list">
          <li>Dr. Sarah Thompson – Cardiologist</li>
          <li>Dr. Emily Nguyen – Pediatrician</li>
          <li>Dr.James Patel – Dermatologist</li>
          <li>Dr.Aparna Ravichandran - Orthopedic</li>
        </ul>
      </div>
    </div>
  );
}
