const db = require('./config/database.js');

async function fixDate() {
    try {
        const query = "UPDATE equipment SET date_purchased = '2024-12-31' WHERE model = 'm50 mark i'";
        const [result] = await db.execute(query);
        console.log(`Updated ${result.affectedRows} rows.`);
    } catch (e) {
        console.error(e);
    } finally {
        process.exit();
    }
}

fixDate();
