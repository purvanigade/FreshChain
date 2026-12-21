
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const batchRoutes = require('./routes/batchRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
// Product API routes
app.use('/api/products', productRoutes);
app.use('/api/batches', batchRoutes);

// Welcome API
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Welcome to FreshChain API!',
        description: 'Smart Perishable Inventory and Expiry Management System'
    });
});

// Health Check API
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'FreshChain server is running successfully!',
        status: 'Healthy'
    });
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'API route not found'
    });
});

// Start server after database connection
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`FreshChain server is running on port ${PORT}`);
            console.log(`Server URL: http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();
