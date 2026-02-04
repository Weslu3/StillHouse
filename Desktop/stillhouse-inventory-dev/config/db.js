const mysql = require("mysql2");

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",           // Default ng XAMPP
  database: "stillhouse_db", // <--- CHECK MO ITO. Kung "stillhouse" lang sa XAMPP mo, alisin ang "_db"
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

db.getConnection((err, connection) => {
  if (err) {
    console.error("❌ MySQL connection failed:", err.message);
  } else {
    console.log("✅ Connected to MySQL Database");
    connection.release();
  }
});

module.exports = db;