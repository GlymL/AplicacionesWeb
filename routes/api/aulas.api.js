const express = require("express");
const { pool } = require("../../DB/mariadb");
const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const search = req.query.search;
        let aulas;

        if (search !== undefined) {
            aulas = await pool.query(
                "SELECT id_aula, nombre, edificio, planta, capacidad, equipamiento, estado FROM aulas WHERE nombre LIKE ?",[`%${search}%`]);
        } else {
            aulas = await pool.query("SELECT id_aula, nombre, edificio, planta, capacidad, equipamiento, estado FROM aulas");
        }

        return res.status(200).json({ 
            ok: true, 
            aulas: aulas 
        });
    } catch (error) {
        console.error("Error fetching aulas:", error);
        res.status(500).json({ ok: false, error: "Error loading aulas" });
    }
});

module.exports = router;