const db = require('../config/database');
const bcrypt = require('bcrypt');

const User = {
    create: async (username, password, role = 'admin') => {
        // Hash the password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Save to database
        const query = 'INSERT INTO users (username, password, role) VALUES (?, ?, ?)';
        const [result] = await db.execute(query, [username, hashedPassword, role]);

        return result.insertId;
    },

    findByUsername: async (username) => {
        const query = 'SELECT * FROM users WHERE username = ?';
        const [rows] = await db.execute(query, [username]);

        return rows[0]; // Returns the user object if found, or undefined if not
    }
};

module.exports = User;