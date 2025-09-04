const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://recipe-system.vercel.app'
  ],
  credentials: true
}));
app.use(express.json());

// Database connection
const connectDB = async () => {
    try {
       await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/recipedb');
        console.log('MongoDB Connected Successfully');
    } catch (error) {
        console.error('MongoDB Connection Error:', error);
        process.exit(1);
    }
};

connectDB();

// Routes
app.use('/api/recipes', require('./routes/recipes'));
app.use('/api/users', require('./routes/users'));
app.use('/api/auth', require('./routes/auth'));

// Test route
app.get('/api/test', (req, res) => {
    res.json({ message: 'Backend is working!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
// Keep the service alive (add this at the very end of server.js)
// Replace the fetch-based keepAlive with:
const keepAlive = () => {
  setInterval(() => {
    console.log('Keep-alive ping:', new Date().toLocaleString());
  }, 14 * 60 * 1000);
};
// Only run keep-alive in production
if (process.env.NODE_ENV === 'production') {
  keepAlive();
}