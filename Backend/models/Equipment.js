const db = require('../config/database');

const Equipment = {
    getInventorySummary: async () => {
        // Query to get total cameras
        const queryCameras = "SELECT COUNT(*) as camera_count FROM equipment WHERE type = 'Body'";
        const [camerasResult] = await db.execute(queryCameras);

        // Query to get total accessories
        const queryAccessories = "SELECT COUNT(*) as accessory_count FROM equipment WHERE type = 'Accessory'";
        const [accessoriesResult] = await db.execute(queryAccessories);

        // Query to get total lenses
        const queryLenses = "SELECT COUNT(*) as lens_count FROM equipment WHERE type = 'Lens'";
        const [lensesResult] = await db.execute(queryLenses);

        // Query to get total tripods
        const queryTripods = "SELECT COUNT(*) as tripod_count FROM equipment WHERE type = 'Tripod'";
        const [tripodsResult] = await db.execute(queryTripods);

        // Query to get total completed transactions/rentals
        // (Assuming anything not 'Rented' or active is handled, or we just count all transactions)
        const queryRentals = "SELECT COUNT(*) as rental_count FROM transactions";
        const [rentalsResult] = await db.execute(queryRentals);

        return {
            camera_count: camerasResult[0].camera_count,
            accessory_count: accessoriesResult[0].accessory_count,
            lens_count: lensesResult[0].lens_count,
            tripod_count: tripodsResult[0].tripod_count,
            rental_count: rentalsResult[0].rental_count
        };
    },

    // 1. Get all equipment by category (type)
    getAllByCategory: async (category) => {
        // Map frontend categories to database types
        const typeMap = {
            cameras: "Body",
            lenses: "Lens",
            accessories: "Accessory",
            tripods: "Tripod",
            printer: "Printer",
            addons: "Add-on"
        };
        const dbType = typeMap[category];

        let query = "SELECT unit_id, brand, model, type, unit_cost, date_purchased as purchase_date, status FROM equipment";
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
            (brand, model, type, unit_cost, date_purchased, status)
            VALUES (?, ?, ?, ?, ?, ?)`;

        // We ensure a price string extracts to number, or default to 0
        const parsedPrice = data.pricePerDay ? parseFloat(String(data.pricePerDay).replace(/[^0-9.]/g, '')) : 0;

        const [result] = await db.execute(query, [
            data.brand,
            data.name,
            data.type,
            parsedPrice,
            data.purchased,
            data.status || 'Available'
        ]);

        return result.insertId; // Returning the auto-generated ID
    },

    // 3. Edit equipment
    update: async (unit_id, data) => {
        const query = `
            UPDATE equipment 
            SET brand = ?, model = ?, type = ?, unit_cost = ?, date_purchased = ?, status = ?
            WHERE unit_id = ?`;

        const parsedPrice = data.pricePerDay ? parseFloat(String(data.pricePerDay).replace(/[^0-9.]/g, '')) : 0;

        const [result] = await db.execute(query, [
            data.brand,
            data.name,
            data.type,
            parsedPrice,
            data.purchased,
            data.status,
            unit_id
        ]);

        return result.affectedRows;
    },

    // 4. Delete equipment
    delete: async (unit_id) => {
        const query = "DELETE FROM equipment WHERE unit_id = ?";
        const [result] = await db.execute(query, [unit_id]);
        return result.affectedRows;
    }
};

module.exports = Equipment;
