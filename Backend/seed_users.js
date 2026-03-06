const User = require('./models/Users');
const db = require('./config/database');

async function seed() {
    try {
        console.log("Starting seed process...");

        // Wait for connection
        await db.getConnection();
        console.log("Connected to database.");

        const users = [
            { username: 'owner', password: 'Owner@stillhouse1', role: 'owner' },
            { username: 'admin1', password: 'Admin@stillhouse1', role: 'admin' },
            { username: 'admin2', password: 'Admin@stillhouse2', role: 'admin' },
            { username: 'admin3', password: 'Admin@stillhouse3', role: 'admin' }
        ];

        for (const user of users) {
            // Check if user exists first to prevent duplicates
            const existingUser = await User.findByUsername(user.username);
            if (existingUser) {
                console.log(`User ${user.username} already exists. Skipping.`);
            } else {
                await User.create(user.username, user.password, user.role);
                console.log(`Created ${user.role} user: ${user.username}`);
            }
        }
        console.log("Seeding complete!");
        process.exit(0);
    } catch (error) {
        console.error("Error during seeding:", error);
        process.exit(1);
    }
}

seed();
