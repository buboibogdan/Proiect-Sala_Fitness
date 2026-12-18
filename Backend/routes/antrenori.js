//antrenor și specializari

const express = require("express");
const pool = require("../config/db");

const router = express.Router();

const SELECT_ANTRENORI = `
    SELECT a.id,
           a.first_name,
           a.last_name,
           COALESCE(
               array_agg(s.denumire) FILTER (WHERE s.denumire IS NOT NULL),
               '{}'
           ) AS specializari
    FROM antrenor a
    LEFT JOIN specializari s ON s.id_antrenor = a.id
`;

// GET /api/antrenori
router.get("/", async (req, res) => {
    const result = await pool.query(`
        ${SELECT_ANTRENORI}
        GROUP BY a.id
        ORDER BY a.id
    `);
    res.json(result.rows);
});

// GET /api/antrenori/:id
router.get("/:id", async (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
        return res.status(400).json({ success: false, message: "ID invalid" });
    }

    const result = await pool.query(`
        ${SELECT_ANTRENORI}
        WHERE a.id = $1
        GROUP BY a.id
    `, [id]);

    if (result.rows.length === 0) {
        return res.status(404).json({ success: false, message: "Antrenorul nu există" });
    }

    res.json(result.rows[0]);
});

module.exports = router;