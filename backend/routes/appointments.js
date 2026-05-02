const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');

// 1. Get all booked appointments
router.get('/', async (req, res) => {
    try {
        const appointments = await Appointment.find().sort({ date: 1, slot: 1 });
        res.status(200).json(appointments);
    } catch (error) {
        console.error("Error fetching appointments:", error);
        res.status(500).json({ message: "Server Error: Could not fetch bookings" });
    }
});

// 2. Save a new booking
router.post('/book', async (req, res) => {
    try {
        const { customer, service, date, slot } = req.body;
        
        // Validation: Check if fields are empty
        if (!customer || !service || !date || !slot) {
            return res.status(400).json({ message: "All fields are required!" });
        }

        // Logic: Prevent double-booking the same slot on the same date
        const existingBooking = await Appointment.findOne({ date, slot });
        if (existingBooking) {
            return res.status(400).json({ message: "This slot is already taken for this date." });
        }

        const newBooking = new Appointment({
            customer, // Matches schema 'customer'
            service,
            date,
            slot
        });

        await newBooking.save();
        res.status(201).json({ message: "Booking Successful!", data: newBooking });
        
    } catch (error) {
        console.error("Error saving booking:", error);
        res.status(500).json({ message: "Server Error: Failed to save booking" });
    }
});

// 3. Delete an appointment
router.delete('/:id', async (req, res) => {
    try {
        await Appointment.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Appointment cancelled" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting appointment" });
    }
});

module.exports = router;