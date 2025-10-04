const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors'); // 1. Make sure this is imported
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');

dotenv.config();

connectDB();

const app = express();

// 2. THIS IS THE MOST IMPORTANT LINE
// It must be placed here, before any routes.
app.use(cors()); 

app.use(express.json()); // For parsing JSON bodies

app.get('/', (req, res) => {
  res.send('API is running...');
});

app.use('/api/users', userRoutes); // Your user routes

const PORT = process.env.PORT || 5000;

app.listen(PORT, console.log(`Server running on port ${PORT}`));