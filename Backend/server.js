const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// 1. Middleware (Must come BEFORE routes)
app.use(cors());
app.use(express.json());

// 2. Import Routes
const transactionRoutes = require('./routes/transaction.routes');
const transactionItemsRoutes = require('./routes/transactionItems.routes');
const authRoutes = require('./routes/auth.routes');
const equipmentRoutes = require('./routes/equipment.routes');
const maintenanceRoutes = require('./routes/maintenance.routes');

// 3. Use Routes
app.use('/api/transactions', transactionRoutes);
app.use('/api/items', transactionItemsRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/equipment', equipmentRoutes);
app.use('/api/maintenance', maintenanceRoutes);

// 4. Health Check Route
app.get('/', (req, res) => {
    res.send('StillHouse API is running...');
});

// 4.5 Auto-Shutdown Heartbeat
let lastHeartbeat = Date.now();
let activeConnections = 0;
app.get('/api/heartbeat', (req, res) => {
    lastHeartbeat = Date.now();
    activeConnections = 1;
    res.json({ ok: true });
});

setInterval(() => {
    if (activeConnections > 0 && Date.now() - lastHeartbeat > 7000) {
        console.log("No heartbeat detected from frontend. Shutting down system...");
        process.exit(0);
    }
}, 3000);

// 5. Single Server Listener (Removed the duplicate http.createServer)
app.listen(PORT, () => {
    console.log(`🚀 Backend running on http://localhost:${PORT}`);
}).on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`❌ Port ${PORT} is still busy. Please kill the process on that port.`);
        process.exit(1);
    } else {
        throw err;
    }
});