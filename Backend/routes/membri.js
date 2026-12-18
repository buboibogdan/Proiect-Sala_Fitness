const express = require("express");
const pool = require("../config/db");

const router = express.Router();

// GET /api/membri
router.get("/", async (req, res) => {
    const result = await pool.query(`
        SELECT id, first_name, last_name, email
        FROM membru
        ORDER BY id
    `);
    res.json(result.rows);
});

// GET /api/membri/:id
router.get("/:id", async (req, res) => {
    const result = await pool.query(
        "SELECT id, first_name, last_name, email FROM membru WHERE id = $1",
        [req.params.id]
    );

    if (result.rows.length === 0) {
        return res.status(404).json({ success: false, message: "Membrul nu există" });
    }

    res.json(result.rows[0]);
});

module.exports = router;