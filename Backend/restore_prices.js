const db = require('./config/database.js');

const seedPrices = {
    "m50 mark i": 450,
    "m50 mark ii": 450,
    "80d": 500,
    "Mini 2 SE": 700,
    "Osmo Pocket": 300,
    "Mic Mini": 200,
    "Kp Mic": 150,
    "Wide Printer": 250,
    "EF-M 22mm prime lens": 100,
    "EF 50 mm prime lens": 100,
    "EF-M 55 - 200mm zoom lens": 100,
    "EF 75 - 300mm zoom lens": 100,
    "5000 b tripod": 150,
    "tt53 tripod": 180,
    "mt-16 mini tripod": 100,
    "vt20 mini tripod": 250,
    "phone holder": 80,
    "magic arm": 120
};

async function restorePrices() {
    try {
        for (const [model, price] of Object.entries(seedPrices)) {
            const query = "UPDATE equipment SET daily_rental_rate = ? WHERE model = ?";
            await db.execute(query, [price, model]);
            console.log(`Updated ${model} to ${price}`);
        }
    } catch (e) {
        console.error(e);
    } finally {
        process.exit();
    }
}

restorePrices();
