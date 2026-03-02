const db = require('../config/database');

const Maintenance = {
    // 1. Get all maintenance records for a specific unit
    getByEquipmentId: async (equipment_id) => {
        const query = `
            SELECT id, type, cost, technician, description, parts_replaced as partsReplaced, 
                   DATE_FORMAT(date, '%b %d, %Y') as date
            FROM maintenance 
            WHERE equipment_id = ?
            ORDER BY date DESC`;
        const [rows] = await db.execute(query, [equipment_id]);
        return rows;
    },

    // 2. Add a new maintenance record
    add: async (data) => {
        const query = `
            INSERT INTO maintenance 
            (equipment_id, type, cost, technician, description, parts_replaced, date)
            VALUES (?, ?, ?, ?, ?, ?, NOW())`;

        const [result] = await db.execute(query, [
            data.equipment_id,
            data.type,
            data.cost,
            data.technician,
            data.description,
            data.partsReplaced || ''
        ]);
        return result.insertId;
    },

    // 3. Edit an existing maintenance record
    update: async (id, data) => {
        const query = `
            UPDATE maintenance 
            SET type = ?, cost = ?, technician = ?, description = ?, parts_replaced = ?
            WHERE id = ?`;

        const [result] = await db.execute(query, [
            data.type,
            data.cost,
            data.technician,
            data.description,
            data.partsReplaced || '',
            id
        ]);
        return result.affectedRows;
    },

    // 4. Delete a maintenance record
    delete: async (id) => {
        const query = 'DELETE FROM maintenance WHERE id = ?';
        const [result] = await db.execute(query, [id]);
        return result.affectedRows;
    }
};

module.exports = Maintenance;
