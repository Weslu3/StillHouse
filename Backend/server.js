const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Import Routes
const transactionRoutes = require('./routes/transaction.routes');
const transactionItemsRoutes = require('./routes/transactionItems.routes');
const authRoutes = require('./routes/auth.routes');
const equipmentRoutes = require('./routes/equipment.routes');
const maintenanceRoutes = require('./routes/maintenance.routes');

// Use Routes
app.use('/api/transactions', transactionRoutes);
app.use('/api/items', transactionItemsRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/equipment', equipmentRoutes);
app.use('/api/maintenance', maintenanceRoutes);

app.listen(3000, () => console.log('Server running on port 3000'));