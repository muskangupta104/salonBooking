const mongoose = require('mongoose');

// The Schema defines the structure of each document in your MongoDB collection
const appointmentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Customer name is required"], // Prevents empty names
        trim: true // Removes accidental extra spaces
    },
    service: {
        type: String,
        required: [true, "Service type is required"],
        enum: ["Haircut", "Beard Trim", "Full Styling"], // Optional: Restricts to specific services
        default: "Haircut"
    },
    date: {
        type: String, 
        required: [true, "Date is required"] // Format: YYYY-MM-DD
    },
    slot: {
        type: String,
        required: [true, "Time slot is required"] // Example: "10:00 AM"
    },
    createdAt: {
        type: Date,
        default: Date.now // Automatically tracks when the booking was created
    }
});

// We create a "Unique Index" to prevent the exact same slot on the same date
// This is a safety net so two people can't book 10:00 AM on May 15th.
appointmentSchema.index({ date: 1, slot: 1 }, { unique: true });

module.exports = mongoose.model('Appointment', appointmentSchema);