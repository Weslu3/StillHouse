const express = require("express");
const router = express.Router();
const db = require("../config/db");
const verifyToken = require('../middleware/auth');

// -------------------------------------------
// 1. SEARCH BAR LOGIC (GET)
// Gamit: /api/equipment/search?q=Canon
// -------------------------------------------
router.get("/search", (req, res) => {
  const searchTerm = req.query.q;
  const sql = "SELECT * FROM Equipment WHERE brand LIKE ? OR model LIKE ?";
  const query = `%${searchTerm}%`; // Para kahit partial word lang (e.g. "Can")

  db.query(sql, [query, query], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// -------------------------------------------
// 2. FILTER BY CATEGORY (GET)
// Gamit: /api/equipment/category/1 (Kung ID 1 ay Cameras)
// -------------------------------------------
router.get("/category/:catId", (req, res) => {
  const sql = "SELECT * FROM Equipment WHERE category_id = ?";
  db.query(sql, [req.params.catId], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  }
  );
});

// -------------------------------------------
// 3. VIEW ALL ITEMS (GET)
// Gamit: /api/equipment
// -------------------------------------------
router.get("/", (req, res) => {
  db.query("SELECT * FROM Equipment", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// -------------------------------------------
// 4. ADD NEW ITEM (POST)
// Gamit: /api/equipment (with JSON body)
// -------------------------------------------
// POST new equipment
router.post("/", verifyToken, (req, res) => {
  if (req.user.role !== 'owner') {
    return res.status(403).json({ error: "Access denied. Owners only." });
  }
  // 1. Dito sa req.body, pinalitan ko na ng 'daily_rental_rate'
  const { category_id, brand, model, type, status, date_purchased, unit_cost, daily_rental_rate } = req.body;

  db.query(
    // 2. Sa INSERT statement, 'daily_rental_rate' na ang column name
    `INSERT INTO Equipment 
      (category_id, brand, model, type, status, date_purchased, unit_cost, daily_rental_rate) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,

    // 3. Sa values array, 'daily_rental_rate' na rin ang variable
    [category_id, brand, model, type, status, date_purchased, unit_cost, daily_rental_rate],

    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Equipment added", id: result.insertId });
    }
  );
});

// -------------------------------------------
// 5. UPDATE ITEM (PUT)
// Gamit: /api/equipment/1 (Para i-update ang item na may unit_id = 1)
// -------------------------------------------
router.put("/:id", verifyToken, (req, res) => {
  if (req.user.role !== 'owner') {
    return res.status(403).json({ error: "Access denied. Owners only." });
  }
  const unitId = req.params.id;

  const { category_id, brand, model, type, status, date_purchased, unit_cost, daily_rental_rate } = req.body;

  const sql = `
    UPDATE Equipment 
    SET category_id=COALESCE(?, category_id), 
        brand=COALESCE(?, brand), 
        model=COALESCE(?, model), 
        type=COALESCE(?, type), 
        status=COALESCE(?, status), 
        date_purchased=COALESCE(?, date_purchased), 
        unit_cost=COALESCE(?, unit_cost), 
        daily_rental_rate=COALESCE(?, daily_rental_rate)
    WHERE unit_id = ?
  `;

  const values = [
    category_id !== undefined ? category_id : null,
    brand !== undefined ? brand : null,
    model !== undefined ? model : null,
    type !== undefined ? type : null,
    status !== undefined ? status : null,
    date_purchased !== undefined ? date_purchased : null,
    unit_cost !== undefined ? unit_cost : null,
    daily_rental_rate !== undefined ? daily_rental_rate : null,
    unitId
  ];

  db.query(sql, values, (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.affectedRows === 0) return res.status(404).json({ message: "Item not found" });

    res.json({ message: "Equipment updated successfully" });
  });
});

// -------------------------------------------
// 6. DELETE ITEM (DELETE)
// Gamit: /api/equipment/1
// -------------------------------------------
router.delete("/:id", verifyToken, (req, res) => {
  if (req.user.role !== 'owner') {
    return res.status(403).json({ error: "Access denied. Owners only." });
  }
  const unitId = req.params.id;
  const sql = "DELETE FROM Equipment WHERE unit_id = ?";

  db.query(sql, [unitId], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.affectedRows === 0) return res.status(404).json({ message: "Item not found" });

    res.json({ message: "Equipment deleted successfully" });
  });
});

module.exports = router;