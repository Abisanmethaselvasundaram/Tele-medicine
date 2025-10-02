// routes/FAQ.js
import React from "react";
import "./FAQ.css";
import { ChevronDown } from "react-feather";

export default function FAQ() {
  const faqs = [
    {
      question: "How do I book an appointment?",
      answer: "You can book an appointment through the patient dashboard after logging in.",
    },
    {
      question: "Are the consultations private?",
      answer: "Yes, all consultations are secured and confidential.",
    },
    {
      question: "Can I choose a specific doctor?",
      answer: "Yes, you can choose from the list of available doctors during booking.",
    },
    {
      question: "What devices are supported?",
      answer: "TeleDoc works on desktop, tablet, and mobile browsers with camera and microphone access.",
    },
  ];

  return (
    <div className="faq-container">
      <h1 className="faq-title">Frequently Asked Questions</h1>
      {faqs.map((item, idx) => (
        <div key={idx} className="faq-item">
          <h3 className="faq-question">
            <ChevronDown size={18} className="faq-icon" />
            {item.question}
          </h3>
          <p className="faq-answer">{item.answer}</p>
        </div>
      ))}
    </div>
  );
}
