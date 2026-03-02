const express = require('express');
const router = express.Router();
const Equipment = require('../models/Equipment');
const verifyToken = require('../middleware/auth');

// Summary for Dashboard Inventory View
router.get('/summary', verifyToken, async (req, res) => {
    try {
        const data = await Equipment.getInventorySummary();
        res.json(data);
    } catch (error) {
        console.error("Equipment API Error:", error.message);
        res.status(500).json({ error: error.message });
    }
});

// Get all by category
router.get('/:category', verifyToken, async (req, res) => {
    try {
        const data = await Equipment.getAllByCategory(req.params.category);
        res.json(data);
    } catch (error) {
        console.error("Equipment Get Error:", error.message);
        res.status(500).json({ error: error.message });
    }
});

// Create new equipment
router.post('/', verifyToken, async (req, res) => {
    try {
        const newId = await Equipment.create(req.body);
        res.json({ message: "Equipment added", id: newId });
    } catch (error) {
        console.error("Equipment Create Error:", error.message);
        res.status(500).json({ error: error.message });
    }
});

// Update equipment
router.put('/:id', verifyToken, async (req, res) => {
    try {
        await Equipment.update(req.params.id, req.body);
        res.json({ message: "Equipment updated" });
    } catch (error) {
        console.error("Equipment Update Error:", error.message);
        res.status(500).json({ error: error.message });
    }
});

// Delete equipment
router.delete('/:id', verifyToken, async (req, res) => {
    try {
        await Equipment.delete(req.params.id);
        res.json({ message: "Equipment deleted" });
    } catch (error) {
        console.error("Equipment Delete Error:", error.message);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
