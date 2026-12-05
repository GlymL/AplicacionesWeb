const express = require("express");
const { pool } = require("../DB/mariadb");
const router = express.Router();

router.get("/", async (req, res) => {

    const session = req.session.user;

    const matriculas_activas = await pool.query("SELECT c.id_curso, c.nombre, c.descripcion, c.imagen, c.fecha_inicio, c.fecha_fin, c.horario, m.fecha_matricula, m.estado FROM matriculas m JOIN cursos c ON m.id_curso = c.id_curso WHERE m.estado = 'activa' AND id_usuario = ?", session.id);
    const matriculas_canceladas = await pool.query("SELECT c.id_curso, c.nombre, c.descripcion, c.imagen, c.fecha_inicio, c.fecha_fin, c.horario, m.fecha_matricula, m.estado FROM matriculas m JOIN cursos c ON m.id_curso = c.id_curso WHERE m.estado = 'cancelada'AND id_usuario = ?", session.id);

    res.status(200).render("mis_matriculas",
        {
            titulo: "Mis matriculas",
            css:"mis_matriculas.css",
            js: "mis_matriculas.js",
            matriculas_activas,
            matriculas_canceladas
        }
    );
});

module.exports = router;