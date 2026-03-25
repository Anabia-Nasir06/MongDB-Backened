const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json());

const PORT = process.env.PORT || 3000;

/**
 * MongoDB Connection
 */
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("✅ MongoDB Connected Successfully");
})
.catch((err) => {
    console.log("❌ MongoDB Connection Error:", err);
});

/**
 * Simple Route (Test API)
 */
app.get('/', (req, res) => {
    res.json({ message: "API is working!" });
});

/**
 * Start Server
 */
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});