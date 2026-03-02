const db = require('../config/database');

const TransactionItem = {
    add: async (data) => {
        const { transaction_id, equipment_id, start_date, end_date, add_ons } = data;

        // 1. Fetch price from equipment using unit_id and daily_rental_fee
        const [equipment] = await db.execute(
            'SELECT daily_rental_fee FROM equipment WHERE unit_id = ?',
            [equipment_id]
        );

        // Safety check to prevent crashing if equipment doesn't exist
        if (equipment.length === 0) {
            throw new Error(`Equipment with ID ${equipment_id} not found.`);
        }

        const daily_fee = equipment[0].daily_rental_fee;

        // 2. Calculate total cost based on date difference
        const days = Math.ceil((new Date(end_date) - new Date(start_date)) / (1000 * 60 * 60 * 24)) || 1;
        const total_cost = days * daily_fee;

        // 3. Insert into transaction_items using the custom transaction_id
        const query = `
            INSERT INTO transaction_items 
            (transaction_id, equipment_id, start_date, end_date, daily_rental_fee, total_cost, add_ons)
            VALUES (?, ?, ?, ?, ?, ?, ?)`;

        const [result] = await db.execute(query, [
            transaction_id, // Link to the 13-char ID from the Transactions table
            equipment_id,
            start_date,
            end_date,
            daily_fee,
            total_cost,
            add_ons
        ]);

        return result.insertId;
    }
};

module.exports = TransactionItem;   