const express = require("express");
const { pool } = require("../DB/mariadb");
const router = express.Router();

router.get("/", async (req, res) => {
     try {

        const cursos = await pool.query("SELECT c.id_curso, c.id_docente, c.id_aula, c.nombre AS curso_nombre, c.descripcion, c.fecha_inicio, c.fecha_fin, c.horario, c.plazas, COUNT(m.id_matricula) AS num_matriculas, c.imagen, c.estado, a.nombre AS aula_nombre, a.edificio, a.planta FROM cursos c JOIN aulas a ON c.id_aula = a.id_aula LEFT JOIN matriculas m ON c.id_curso = m.id_curso  WHERE c.estado = 'activo' AND m.estado = 'activa' GROUP BY m.id_curso;");

        res.status(200).render("cursos", {
            titulo: "Cursos",
            css: "cursos.css",
            js: "cursos.js",
            cursos: cursos
        });

    } catch (error) {
        console.error("Error fetching cursos:", error);
        res.status(500).send("Error loading cursos");
    }
});

module.exports = router;