// routes/Contact.js
import React from "react";
import "./Contact.css";
import { Mail, Phone, MapPin } from "react-feather";

export default function Contact() {
  return (
    <div className="contact-container">
      <h1 className="contact-title">Contact Us</h1>
      <p className="contact-subtitle">
        We’re here to help! Reach out to us through any of the following methods.
      </p>
      <div className="contact-info">
        <div className="info-item">
          <Mail className="icon" />
          <span>Telemedicine@teledoc.com</span>
        </div>
        <div className="info-item">
          <Phone className="icon" />
          <span>+91 8500400789</span>
        </div>
        <div className="info-item">
          <MapPin className="icon" />
          <span>PAN street,NewYork City</span>
        </div>
      </div>
      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Email Address" required />
        <textarea rows="5" placeholder="Your Message" required></textarea>
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}
