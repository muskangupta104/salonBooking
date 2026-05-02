// src/App.js
import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [appointments, setAppointments] = useState([]);
  const [formData, setFormData] = useState({
    customer: '',
    service: 'Haircut',
    slot: ''
  });

  // Load existing bookings
  useEffect(() => {
    fetch('http://localhost:5000/appointments')
      .then(res => res.json())
      .then(data => setAppointments(data));
  }, []);

  const handleBook = async () => {
    if (!formData.customer || !formData.slot) {
      alert("Please fill in all fields");
      return;
    }

    const response = await fetch('http://localhost:5000/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    if (response.ok) {
      const newApt = await response.json();
      setAppointments([...appointments, newApt]); // Update UI instantly
      setFormData({ ...formData, customer: '', slot: '' }); // Reset form
    } else {
      alert("That slot is already taken!");
    }
  };

  const handleCancel = async (index) => {
    const response = await fetch(`http://localhost:5000/appointments/${index}`, {
      method: 'DELETE'
    });
    if (response.ok) {
      setAppointments(appointments.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="container">
      <header>
        <h1>Lux Salon Booking</h1>
        <p>Premium Grooming & Style</p>
      </header>

      <section className="booking-form">
        <h3>Reserve Your Slot</h3>
        <input 
          placeholder="Client Name" 
          value={formData.customer}
          onChange={(e) => setFormData({...formData, customer: e.target.value})} 
        />
        <select onChange={(e) => setFormData({...formData, service: e.target.value})}>
          <option value="Haircut">Haircut</option>
          <option value="Beard Trim">Beard Trim</option>
          <option value="Full Styling">Full Styling</option>
        </select>
        <input 
          type="time" 
          value={formData.slot}
          onChange={(e) => setFormData({...formData, slot: e.target.value})} 
        />
        <button onClick={handleBook}>Confirm Reservation</button>
      </section>

      <section className="schedule">
        <h3>Today's Schedule</h3>
        {appointments.length === 0 ? <p>No bookings yet.</p> : (
          appointments.map((apt, index) => (
            <div key={index} className="appointment-card">
              <div>
                <strong>{apt.slot}</strong> — {apt.customer} 
                <br />
                <small style={{color: '#888'}}>{apt.service}</small>
              </div>
              <button className="cancel-btn" onClick={() => handleCancel(index)}>Cancel</button>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default App;