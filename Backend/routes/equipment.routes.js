const express = require('express');
const router = express.Router();
const Equipment = require('../models/Equipment');
const verifyToken = require('../middleware/auth');

// Get Summary for Dashboard
router.get('/summary', verifyToken, async (req, res) => {
    try {
        const data = await Equipment.getInventorySummary();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all by category
router.get('/:category', verifyToken, async (req, res) => {
    try {
        const data = await Equipment.getAllByCategory(req.params.category);
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create
router.post('/', verifyToken, async (req, res) => {
    try {
        if (req.user.role !== 'owner') {
            return res.status(403).json({ error: "Access denied. Owners only." });
        }
        const newId = await Equipment.create(req.body);
        res.json({ message: "Equipment added", id: newId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update
router.put('/:id', verifyToken, async (req, res) => {
    try {
        if (req.user.role !== 'owner') {
            return res.status(403).json({ error: "Access denied. Owners only." });
        }
        await Equipment.update(req.params.id, req.body);
        res.json({ message: "Equipment updated" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete
router.delete('/:id', verifyToken, async (req, res) => {
    try {
        if (req.user.role !== 'owner') {
            return res.status(403).json({ error: "Access denied. Owners only." });
        }
        await Equipment.delete(req.params.id);
        res.json({ message: "Equipment deleted" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;