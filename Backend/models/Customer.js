const db = require('../config/database');

const Customer = {
    // 1. Find or Create
    findOrCreate: async (fullName) => {
        // First, check if the customer already exists by their exact name
        const findQuery = `SELECT customer_id FROM customers WHERE full_name = ? LIMIT 1`;
        const [rows] = await db.execute(findQuery, [fullName]);

        if (rows.length > 0) {
            // Customer found, return their ID
            return rows[0].customer_id;
        }

        // Customer not found, insert them
        const insertQuery = `INSERT INTO customers (full_name) VALUES (?)`;
        const [result] = await db.execute(insertQuery, [fullName]);

        // Return the newly generated auto-incrementing ID
        return result.insertId;
    }
};

module.exports = Customer;
