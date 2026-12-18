const express = require("express");
const pool = require("../config/db");

const router = express.Router();

// GET /api/tipuri-abonament
router.get("/", async (req, res) => {
    const result = await pool.query(`
        SELECT id, denumire, price, valabilitate_zile, interval_orar
        FROM tip_abonament
        ORDER BY price
    `);
    res.json(result.rows);
});

module.exports = router;