const db = require('./config/database.js');

async function checkPrices() {
    try {
        const [rows] = await db.execute("SELECT unit_id, model, unit_cost, daily_rental_rate FROM equipment");
        console.table(rows);
    } catch (e) {
        console.error(e);
    } finally {
        process.exit();
    }
}

checkPrices();
