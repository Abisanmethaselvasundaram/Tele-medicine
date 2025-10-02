import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import LandingPage from "./routes/Landingpage";
import DoctorLogin from "./routes/DoctorLogin";
import PatientLogin from "./routes/PatientLogin";
import DoctorDashboard from "./routes/DoctorDashboard";
import PatientDashboard from "./routes/PatientDashboard";
import About from "./routes/About";
import Contact from "./routes/contact";
import FAQ from "./routes/FAQ";
import Navbar from "./components/Navbar";
import "./App.css";


function AppRoutes() {
  const location = useLocation();
  const state = location.state;

  return (
    <><Navbar /><Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/faq" element={<FAQ />} />
      <Route path="/doctor-login" element={<DoctorLogin />} />
      <Route path="/patient-login" element={<PatientLogin />} />
      <Route
        path="/doctor-dashboard"
        element={<DoctorDashboard
          user={{ username: state?.username || "Doctor" }}
          onLogout={() => (window.location.href = "/doctor-login")} />} />
      <Route
        path="/patient-dashboard"
        element={<PatientDashboard
          user={{ username: state?.username || "Patient" }}
          onLogout={() => (window.location.href = "/patient-login")} />} />
    </Routes></>
  );
}


export default function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}
