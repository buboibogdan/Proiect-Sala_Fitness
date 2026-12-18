const express = require("express");
const pool = require("../config/db");

const router = express.Router();

router.get("/", (req, res) => {
    res.send("Fitness Backend is running!");
});

router.get("/test-db", async (req, res) => {
    const result = await pool.query("SELECT NOW()");
    res.json({
        success: true,
        message: "Connected to Neon!",
        time: result.rows[0].now
    });
});

module.exports = router;