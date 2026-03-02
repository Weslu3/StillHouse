const mysql = require('mysql2/promise');

async function run() {
    try {
        const conn = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'stillhouse_db'
        });

        const query = `
            CREATE TABLE IF NOT EXISTS maintenance (
                id INT AUTO_INCREMENT PRIMARY KEY,
                equipment_id INT NOT NULL,
                type VARCHAR(100) NOT NULL,
                cost DECIMAL(10,2) NOT NULL DEFAULT 0.00,
                technician VARCHAR(100),
                description TEXT,
                parts_replaced VARCHAR(255),
                date DATETIME,
                FOREIGN KEY (equipment_id) REFERENCES equipment(unit_id) ON DELETE CASCADE
            );
        `;

        await conn.query(query);
        console.log('Successfully created maintenance table');
        process.exit(0);
    } catch (err) {
        console.error("Migration Error:", err);
        process.exit(1);
    }
}

run();
