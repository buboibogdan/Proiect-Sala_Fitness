//program_clase, clasa_grup și antrenor

const express = require("express");
const pool = require("../config/db");

const router = express.Router();

// GET /api/clase
router.get("/", async (req, res) => {
    const result = await pool.query(`
        SELECT p.id,
               p.ziua_sapt,
               p.ora_clasa,
               p.ora_sfarsit,
               c.id AS id_clasa,
               c.denumire,
               c.locuri_maxime,
               a.id AS id_antrenor,
               a.first_name,
               a.last_name
        FROM program_clase p
        JOIN clasa_grup c ON c.id = p.id_clasa
        JOIN antrenor a   ON a.id = p.id_antrenor
        ORDER BY c.id, p.id
    `);
    res.json(result.rows);
});

module.exports = router;