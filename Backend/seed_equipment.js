require('dotenv').config();
const mysql = require('mysql2/promise');

const seedNewEquipment = async () => {
    try {
        const pool = mysql.createPool({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'stillhouse_db',
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0
        });

        console.log("Connected to the database. Seeding new equipment...");

        const itemsToSeed = [
            // Lenses
            { brand: 'Canon', model: 'EF-M 22mm prime lens', type: 'Lens', unit_cost: 300, date_purchased: new Date(), status: 'Available' },
            { brand: 'Canon', model: 'EF 50 mm prime lens', type: 'Lens', unit_cost: 350, date_purchased: new Date(), status: 'Available' },
            { brand: 'Canon', model: 'EF-M 55 - 200mm zoom lens', type: 'Lens', unit_cost: 500, date_purchased: new Date(), status: 'Available' },
            { brand: 'Canon', model: 'EF 75 - 300mm zoom lens', type: 'Lens', unit_cost: 600, date_purchased: new Date(), status: 'Available' },
            // Tripods
            { brand: 'Meingrafie', model: '5000 b tripod', type: 'Tripod', unit_cost: 200, date_purchased: new Date(), status: 'Available' },
            { brand: 'Ulanzi', model: 'tt53 tripod', type: 'Tripod', unit_cost: 150, date_purchased: new Date(), status: 'Available' },
            { brand: 'Ulanzi', model: 'mt-16 mini tripod', type: 'Tripod', unit_cost: 100, date_purchased: new Date(), status: 'Available' },
            { brand: 'Smallrig', model: 'vt20 mini tripod', type: 'Tripod', unit_cost: 250, date_purchased: new Date(), status: 'Available' },
            // Add-ons / Accessories
            { brand: 'Dji', model: 'Mic Mini', type: 'Accessory', unit_cost: 400, date_purchased: new Date(), status: 'Available' },
            { brand: 'Kimp', model: 'Kp Mic', type: 'Accessory', unit_cost: 300, date_purchased: new Date(), status: 'Available' },
            { brand: 'Smallrig', model: 'phone holder', type: 'Accessory', unit_cost: 50, date_purchased: new Date(), status: 'Available' },
            { brand: 'Smallrig', model: 'magic arm', type: 'Accessory', unit_cost: 100, date_purchased: new Date(), status: 'Available' }
        ];

        const query = `
            INSERT INTO equipment 
            (brand, model, type, unit_cost, date_purchased, status)
            VALUES (?, ?, ?, ?, ?, ?)`;

        for (const item of itemsToSeed) {
            await pool.execute(query, [
                item.brand,
                item.model,
                item.type,
                item.unit_cost,
                item.date_purchased,
                item.status
            ]);
            console.log(`Seeded: ${item.brand} ${item.model}`);
        }

        console.log("Seeding complete. Closing connection.");
        await pool.end();

    } catch (error) {
        console.error("Error seeding equipment:", error);
    }
};

seedNewEquipment();
