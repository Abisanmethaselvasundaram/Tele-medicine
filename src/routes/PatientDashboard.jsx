// src/components/PatientDashboard.jsx
import React, { useState, useRef, useEffect } from 'react';
import VideoCall from "../components/VideoCall";
import Navbar from "../components/Navbar";
const PatientDashboard = () => {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
  });

  const [isVideoCallStarted, setIsVideoCallStarted] = useState(false);
  const [countdown, setCountdown] = useState('');
  const [user, setUser] = useState(null);
  const localVideoRef = useRef(null); // Video element for patient's camera
  const remoteVideoRef = useRef(null); // Video element for doctor's camera

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Save appointment to localStorage
    const existingAppointments = JSON.parse(localStorage.getItem('appointments')) || [];
    const updatedAppointments = [...existingAppointments, formData];
    localStorage.setItem('appointments', JSON.stringify(updatedAppointments));

    alert('Appointment booked!');
    setFormData({ name: '', date: '', time: '' });

    // Set up the countdown and the video call at the scheduled time
    scheduleVideoCall(formData.date, formData.time);
  };

  const scheduleVideoCall = (appointmentDate, appointmentTime) => {
    // Combine the date and time into a single Date object
    const appointmentDateTime = new Date(`${appointmentDate}T${appointmentTime}:00`);

    // Calculate the difference between now and the appointment time
    const currentTime = new Date();
    const timeDifference = appointmentDateTime - currentTime;

    // If the time difference is greater than zero, we can schedule the call
    if (timeDifference > 0) {
      // Update countdown every second
      const countdownInterval = setInterval(() => {
        const now = new Date();
        const timeLeft = appointmentDateTime - now;
        if (timeLeft <= 0) {
          clearInterval(countdownInterval);
          startVideoCall();
        } else {
          const minutesLeft = Math.floor(timeLeft / 60000);
          const secondsLeft = Math.floor((timeLeft % 60000) / 1000);
          setCountdown(`${minutesLeft}m ${secondsLeft}s`);
        }
      }, 1000);
    } else {
      alert('The appointment time has already passed.');
    }
  };

  const startVideoCall = () => {
    setIsVideoCallStarted(true);

    // Simulating WebRTC stream (replace this with actual WebRTC logic)
    const localStream = localVideoRef.current.srcObject; // Local camera stream
    remoteVideoRef.current.srcObject = localStream; // Mimic remote stream with local for demo purposes

    alert('Video call started!');
  };

  useEffect(() => {
    if (isVideoCallStarted) {
      // Initialize WebRTC or any other video call system here.
    }
  }, [isVideoCallStarted]);

  return (
    <div style={{ padding: '20px' }}>
      <div className="dashboard-container">
            <Navbar user={user} onLogout={() => setUser(null)} />
      <h2>Patient Dashboard</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: '0 auto' }}>
        <div>
          <label>Name of Patient:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', margin: '8px 0' }}
          />
        </div>

        <div>
          <label>Date of Appointment:</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', margin: '8px 0' }}
          />
        </div>

        <div>
          <label>Time of Appointment:</label>
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', margin: '8px 0' }}
          />
        </div>

        <button type="submit" style={{ marginTop: '10px' }}>Book Appointment</button>
      </form>

      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <h3>Video Call</h3>

        {/* Show countdown timer before the call */}
        {countdown && !isVideoCallStarted && <p>Time until call: {countdown}</p>}

          </div>
          <VideoCall />
      </div>
      </div>
  );
};

export default PatientDashboard;