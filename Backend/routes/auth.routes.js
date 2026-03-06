const express = require('express');
const router = express.Router();
const User = require('../models/Users');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../config/database');
const verifyToken = require('../middleware/auth');

router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ error: "Username and password are required" });
        }

        const user = await User.findByUsername(username);

        if (!user) {
            return res.status(401).json({ error: "Invalid username or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ error: "Invalid username or password" });
        }

        // Log the successful login in login_logs
        try {
            await db.execute('INSERT INTO login_logs (user_id) VALUES (?)', [user.user_id]);
        } catch (logErr) {
            console.error("Login logging error:", logErr.message);
        }

        const secret = process.env.JWT_SECRET || 'stillhouse_secret_key_2026';

        // Add role to token
        const token = jwt.sign(
            { userId: user.user_id, username: user.username, role: user.role },
            secret,
            { expiresIn: '8h' }
        );

        res.status(200).json({
            message: "Login successful!",
            token: token,
            user: { id: user.user_id, username: user.username, role: user.role }
        });

    } catch (error) {
        console.error("❌ Login Error:", error.message);
        res.status(500).json({ error: error.message });
    }
});

// New route for getting login logs (only owner)
router.get('/logs', verifyToken, async (req, res) => {
    try {
        if (req.user.role !== 'owner') {
            return res.status(403).json({ error: "Access denied. Owner role required." });
        }

        const query = `
            SELECT l.id, u.username, l.login_time 
            FROM login_logs l
            JOIN users u ON l.user_id = u.user_id
            ORDER BY l.login_time DESC
        `;
        const [logs] = await db.execute(query);
        res.status(200).json(logs);
    } catch (error) {
        console.error("Fetch Logs Error:", error.message);
        res.status(500).json({ error: "Failed to fetch log-ins" });
    }
});

module.exports = router;