import React, { useState } from 'react';
import axios from 'axios';

function BookingForm() {
    const [formData, setFormData] = useState({
        name: '', service: '', date: '', slot: ''
    });

    const slots = ["09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM"];

    const handleBook = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/appointments/book', formData);
            alert("Appointment Booked!");
        } catch (error) {
            console.error("Error booking appointment", error);
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Book a Salon Appointment</h2>
            <form onSubmit={handleBook}>
                <input type="text" placeholder="Your Name" onChange={(e) => setFormData({...formData, name: e.target.value})} required /><br/>
                <select onChange={(e) => setFormData({...formData, service: e.target.value})} required>
                    <option value="">Select Service</option>
                    <option value="Haircut">Haircut</option>
                    <option value="Manicure">Manicure</option>
                </select><br/>
                <input type="date" onChange={(e) => setFormData({...formData, date: e.target.value})} required /><br/>
                <select onChange={(e) => setFormData({...formData, slot: e.target.value})} required>
                    <option value="">Select Time Slot</option>
                    {slots.map(s => <option key={s} value={s}>{s}</option>)}
                </select><br/>
                <button type="submit">Book Now</button>
            </form>
        </div>
    );
}

export default BookingForm;