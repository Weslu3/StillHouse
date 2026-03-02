const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    // 1. Get the token from the header
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Format is "Bearer <token>"

    if (!token) {
        return res.status(403).json({ error: "Access denied. Please log in." });
    }

    try {
        // 2. Decrypt the token
        const secret = process.env.JWT_SECRET || 'stillhouse_secret_key_2026';
        const verified = jwt.verify(token, secret);

        // 3. Attach the decrypted user data to the request!
        req.user = verified;

        // 4. Let them pass to the transaction route
        next();
    } catch (error) {
        res.status(401).json({ error: "Invalid or expired token." });
    }
};

module.exports = verifyToken;