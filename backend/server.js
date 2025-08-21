require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const patientRoutes = require('./routes/patientRoutes');
const campRoutes = require('./routes/campRoutes');
const faceRoutes = require('./routes/faceRoutes');
const villageRoutes = require('./routes/villageRoutes');

const app = express();
const PORT = process.env.PORT || 5002; // Default to 5002 if not provided
const HOST = '0.0.0.0'; // Bind to all network interfaces inside Docker

// Connect to MongoDB (only if not in a test environment)
if (process.env.NODE_ENV !== 'test') {
    connectDB();
}

// Middleware
app.use(cors());
// Allow all CORS preflight requests
app.options('*', cors());

app.use(express.json());

// Routes
app.use('/api/patients', patientRoutes);
app.use('/api/camps', campRoutes); 
app.use('/api/faces', faceRoutes);
app.use('/api/village', villageRoutes);

app.get('/', (req, res) => {
    res.send('Welcome to ShaimCare API');
});

// Start Server
app.listen(PORT, HOST, () => {
    console.log(`🚀 Server running on http://${HOST}:${PORT}`);
});
