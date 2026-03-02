const mysql = require('mysql2');
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',      // Default to root
    password: process.env.DB_PASS || '',      // Default to empty (XAMPP standard)
    database: process.env.DB_NAME || 'stillhouse_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test the connection immediately on startup
pool.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Database Pool Connection Error:', err.message);
    } else {
        console.log('✅ Database Pool Connected to stillhouse_db');
        connection.release();
    }
});

module.exports = pool.promise();