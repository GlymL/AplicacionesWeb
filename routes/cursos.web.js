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


router.get("/:id", async (req, res) => {
    const id_curso = req.params.id;
    const user = req.session?.user;

    try {
        const rows = await pool.query(
            `SELECT c.id_curso, c.id_docente, c.id_aula, c.nombre AS curso_nombre, c.descripcion,
                    c.fecha_inicio, c.fecha_fin, c.horario, c.plazas, c.imagen, c.estado,
                    a.nombre AS aula_nombre, a.edificio, a.planta,
                    d.nombre, d.email, d.telefono, d.especialidad, d.foto
             FROM cursos c
             JOIN aulas a ON c.id_aula = a.id_aula
             JOIN docentes d ON c.id_docente = d.id_docente
             WHERE c.id_curso = ?`,
            [id_curso]
        );

        if (rows.length === 0) {
            return res.status(404).send(`No existe el curso con id ${id_curso}`);
        }

        let matricula = false;

        if (user) {
            const matriculas = await pool.query(
                "SELECT id_usuario, id_curso, estado FROM matriculas WHERE id_usuario = ? AND id_curso = ?",
                [user.id, id_curso]
            );
            if (matriculas.length > 0) matricula = matriculas[0];
        }

        return res.status(200).render("curso", {
            css: "curso.css",
            js: "curso.js",
            user,
            curso: rows[0],
            matricula
        });
    } catch (error) {
        console.error("Error fetching curso:", error);
        res.status(500).send(`Error al cargar el curso con id ${id_curso}`);
    }
});


module.exports = router;