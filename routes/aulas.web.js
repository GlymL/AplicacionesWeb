const express = require("express");
const { pool } = require("../DB/mariadb");
const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const aulas = await pool.query(
            "SELECT id_aula, nombre, edificio, planta, capacidad, equipamiento, estado FROM aulas"
        );

        res.status(200).render('aulas', {
            titulo: "Aulas",
            css: "aulas.css",
            js: "aulas.js",
            aulas: aulas
        });
    } catch (error) {
        console.error("Error loading aulas:", error);
        res.status(500).send("Error loading aulas");
    }
});

module.exports = router;