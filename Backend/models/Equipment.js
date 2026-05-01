const db = require('../config/database.js');

const Equipment = {
    // Optimized Summary: One query instead of five!
    getInventorySummary: async () => {
        try {
            const query = `
                SELECT 
                    SUM(CASE WHEN type = 'Body' THEN 1 ELSE 0 END) as camera_count,
                    SUM(CASE WHEN type = 'Accessory' THEN 1 ELSE 0 END) as accessory_count,
                    SUM(CASE WHEN type = 'Lens' THEN 1 ELSE 0 END) as lens_count,
                    SUM(CASE WHEN type = 'Tripod' THEN 1 ELSE 0 END) as tripod_count,
                    (SELECT COUNT(*) FROM transactions) as rental_count
                FROM equipment`;

            const [rows] = await db.execute(query);
            const counts = rows[0];

            return {
                camera_count: counts.camera_count || 0,
                accessory_count: counts.accessory_count || 0,
                lens_count: counts.lens_count || 0,
                tripod_count: counts.tripod_count || 0,
                rental_count: counts.rental_count || 0
            };
        } catch (error) {
            console.error("Summary Query Error:", error.message);
            throw error;
        }
    },

    // 1. Get all equipment by category (type)
    getAllByCategory: async (category) => {
        const typeMap = {
            cameras: "Body",
            lenses: "Lens",
            accessories: "Accessory",
            tripods: "Tripod",
            printer: "Printer",
            addons: "Add-on"
        };
        const dbType = typeMap[category];

        // Ensure we are selecting 'model' so the frontend can display the name
        let query = "SELECT unit_id, brand, model, type, unit_cost, date_purchased as purchase_date, status, daily_rental_rate FROM equipment";
        let params = [];

        if (dbType) {
            query += " WHERE type = ?";
            params.push(dbType);
        }

        const [rows] = await db.execute(query, params);
        return rows;
    },

    // 2. Add an equipment item
    create: async (data) => {
        const query = `
            INSERT INTO equipment 
            (brand, model, type, unit_cost, daily_rental_rate, date_purchased, status)
            VALUES (?, ?, ?, ?, ?, ?, ?)`;

        const [result] = await db.execute(query, [
            data.brand,
            data.model || data.name, // Use model if name is empty
            data.type,
            data.unit_cost !== undefined ? data.unit_cost : 0,
            data.daily_rental_rate !== undefined ? data.daily_rental_rate : (data.pricePerDay || 0),
            data.date_purchased || data.purchased,
            data.status || 'Available'
        ]);

        return result.insertId;
    },

    // 3. Edit equipment
    update: async (unit_id, data) => {
        const query = `
            UPDATE equipment 
            SET brand = ?, model = ?, type = ?, unit_cost = ?, daily_rental_rate = ?, date_purchased = ?, status = ?
            WHERE unit_id = ?`;

        const [result] = await db.execute(query, [
            data.brand || '',
            data.model || data.name || '',
            data.type || '',
            data.unit_cost !== undefined ? data.unit_cost : 0,
            data.daily_rental_rate !== undefined ? data.daily_rental_rate : (data.pricePerDay || 0),
            data.date_purchased || data.purchased || new Date(),
            data.status || 'Available',
            unit_id
        ]);

        return result.affectedRows;
    },

    // 4. Delete equipment
    delete: async (unit_id) => {
        const [result] = await db.execute("DELETE FROM equipment WHERE unit_id = ?", [unit_id]);
        return result.affectedRows;
    }
};

module.exports = Equipment;