const mysql = require('mysql2/promise');

async function run() {
    try {
        const conn = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'stillhouse_db'
        });

        // 1. Add role column to users (default to admin so we don't break existing stuff)
        try {
            await conn.query(`ALTER TABLE users ADD COLUMN role VARCHAR(20) DEFAULT 'admin';`);
            console.log('Successfully added role column to users');
        } catch (e) {
            console.log('Role column might already exist:', e.message);
        }

        // 2. Set admin1 to owner just for testing
        // Or create an 'owner' user later in seed script
        await conn.query(`UPDATE users SET role = 'owner' WHERE username = 'owner';`);

        // 3. Create login_logs table
        const queryLogs = `
            CREATE TABLE IF NOT EXISTS login_logs (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT NOT NULL,
                login_time DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
            );
        `;
        await conn.query(queryLogs);
        console.log('Successfully created login_logs table');

        process.exit(0);
    } catch (err) {
        console.error("Migration Error:", err);
        process.exit(1);
    }
}

run();
