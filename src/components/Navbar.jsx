// src/components/Navbar.js
import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={styles.navbar}>
      <h2 style={styles.logo}>🩺 TeleMedicine</h2>
      <div style={styles.links}><t />
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/about" style={styles.link}>About</Link>
        <Link to="/contact" style={styles.link}>Contact</Link>
        <Link to="/faq" style={styles.link}>FAQ</Link>
        <Link to="/doctor-login" style={styles.link}>Doctor Login</Link>
        <Link to="/patient-login" style={styles.link}>Patient Login</Link>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    background: "linear-gradient(90deg, #2c3e50, #34495e)",
    color: "white",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    position: "sticky",
    top: 10,
    zIndex: 2000,
  },
  logo: {
    margin: 0,
    fontSize: "1.8rem",
    fontWeight: "bold",
    fontFamily: "Segoe UI, sans-serif",
  },
  links: {
    display: "flex",
    gap: "1.5rem",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "1rem",
    fontWeight: 500,
    transition: "color 0.3s ease, transform 0.2s ease",
    fontFamily: "Segoe UI, sans-serif",
  },
  linkHover: {
    color: "#1abc9c",
  },
};

// Add hover effect manually (React inline doesn't support `:hover`, so optionally move styles to CSS file for hover)
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll("nav a");
  navLinks.forEach((link) => {
    link.addEventListener("mouseenter", () => {
      link.style.color = "#1abc9c";
      link.style.transform = "scale(1.05)";
    });
    link.addEventListener("mouseleave", () => {
      link.style.color = "white";
      link.style.transform = "scale(1)";
    });
  });
});

export default Navbar;
