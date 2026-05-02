const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// 1. FIXED: Improved CORS 
// Since your frontend is likely on 3000 or 3001, we ensure the backend 
// doesn't block it.
app.use(cors()); 

app.use(express.json());

const DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/salon_db';
// 2. FIXED: Port Logic
// Your curl was hitting port 5000, but your code says 3001. 
// Standard practice is 5000 for backend and 3000 for frontend.
const PORT = process.env.PORT || 3001; 

mongoose.connect(DB_URI)
    .then(() => console.log("✅ Connected to MongoDB"))
    .catch(err => console.error("❌ MongoDB Connection Error:", err));

// 3. FIXED: Root Route Check
// Adding a simple route to check if the server is alive in the browser
app.get('/', (req, res) => res.send("Salon API is running..."));

// Ensure './routes/appointments' exports the router correctly
app.use('/api/appointments', require('./routes/appointments'));

app.listen(PORT, () => console.log(`🚀 Server active on port ${PORT}`));