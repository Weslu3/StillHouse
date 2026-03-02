const express = require('express');
const router = express.Router();
const Maintenance = require('../models/Maintenance');
const verifyToken = require('../middleware/auth');

// Get all maintenance records for an equipment piece
router.get('/:equipmentId', verifyToken, async (req, res) => {
    try {
        const data = await Maintenance.getByEquipmentId(req.params.equipmentId);
        res.json(data);
    } catch (error) {
        console.error("Maintenance Get Error:", error.message);
        res.status(500).json({ error: error.message });
    }
});

// Add a maintenance record
router.post('/', verifyToken, async (req, res) => {
    try {
        const newId = await Maintenance.add(req.body);
        res.json({ message: "Maintenance added", id: newId });
    } catch (error) {
        console.error("Maintenance Create Error:", error.message);
        res.status(500).json({ error: error.message });
    }
});

// Update a maintenance record
router.put('/:id', verifyToken, async (req, res) => {
    try {
        await Maintenance.update(req.params.id, req.body);
        res.json({ message: "Maintenance updated" });
    } catch (error) {
        console.error("Maintenance Update Error:", error.message);
        res.status(500).json({ error: error.message });
    }
});

// Delete a maintenance record
router.delete('/:id', verifyToken, async (req, res) => {
    try {
        await Maintenance.delete(req.params.id);
        res.json({ message: "Maintenance deleted" });
    } catch (error) {
        console.error("Maintenance Delete Error:", error.message);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
