const express = require('express');
const router = express.Router();
const User = require('../models/Users');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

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

        // --- FIX START ---
        // 1. Get the secret from .env OR use a hardcoded fallback so it doesn't crash
        const secret = process.env.JWT_SECRET || 'stillhouse_secret_key_2026';

        // 2. Log to your terminal so you can verify it's working
        console.log(`🔑 Generating token for: ${user.username}`);

        const token = jwt.sign(
            { userId: user.user_id, username: user.username },
            secret,
            { expiresIn: '8h' }
        );
        // --- FIX END ---

        res.status(200).json({
            message: "Login successful!",
            token: token,
            user: { id: user.user_id, username: user.username } // Good practice to send user info too
        });

    } catch (error) {
        console.error("❌ Login Error:", error.message);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;