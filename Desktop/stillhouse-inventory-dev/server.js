console.log("1. Starting server script..."); // <--- MARKER 1

const express = require("express");
const cors = require("cors");
const app = express();

console.log("2. Libraries loaded..."); // <--- MARKER 2

// Middleware
app.use(cors());
app.use(express.json());

// Import Routes
const equipmentRoutes = require("./routes/equipment.routes");

// Route Setup
app.use("/api/equipment", equipmentRoutes);

// Test Route
app.get("/", (req, res) => {
    res.send("Inventory Backend is Running...");
});

console.log("3. Attempting to start server on port 3000..."); // <--- MARKER 3

// Start Server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`4. ✅ SUCCESS! Server running on http://localhost:${PORT}`);
});