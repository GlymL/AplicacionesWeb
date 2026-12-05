const express = require("express");
const { pool } = require("../DB/mariadb");
const router = express.Router();

router.get("/", async (req, res) => {
    res.status(200).render("administracion",
        {
            titulo: "Administracion",
            css: "administracion.css",
            js: null
        }
    );
});

router.get("/cursos", async (req, res) => {
    try {
        const cursos = await pool.query("SELECT c.id_curso, c.nombre AS curso_nombre, d.nombre AS docente_nombre, a.nombre AS aula_nombre, a.edificio, a.planta, c.fecha_inicio, c.fecha_fin, c.horario, c.plazas, COUNT(m.id_matricula) AS num_matriculas, c.estado FROM cursos c JOIN docentes d ON c.id_docente = d.id_docente JOIN aulas a ON c.id_aula = a.id_aula LEFT JOIN matriculas m ON c.id_curso = m.id_curso WHERE m.estado = 'activa' GROUP BY id_curso;");
        
        return res.status(200).render("administracion-cursos",
        {
            titulo: "Administracion - Cursos",
            css: "administracion-table.css",
            js: null,
            cursos
        }
    );
    } catch (error) {
        return res.status(500).json({ ok: false, redirect: "/administracion" });
    }
});

router.get("/matriculas", async (req, res) => {

    try {
        const matriculas = await pool.query("SELECT m.id_matricula, m.fecha_matricula, m.estado, u.id_usuario, u.email AS usuario_email, c.id_curso, c.nombre AS curso_nombre FROM matriculas m JOIN usuarios u ON m.id_usuario = u.id_usuario JOIN cursos c ON m.id_curso = c.id_curso;");
        
        return res.status(200).render("administracion-matriculas",
        {
            titulo: "Administracion - Matriculas",
            css: "administracion-table.css",
            js: "administracion-matriculas.js",
            matriculas
        }
    );
    } catch (error) {
        return res.status(500).json({ ok: false, redirect: "/administracion" });
    }

    
});

router.get("/usuarios", async (req, res) => {
    try {
        const usuarios = await pool.query("SELECT id_usuario, nombre, email, rol, fecha_registro, activo FROM usuarios");

        return res.status(200).render("administracion-usuarios",
        {
            titulo: "Administracion - Usuarios",
            css: "administracion-table.css",
            js: null,
            usuarios
        }
    );
    } catch (error) {
        return res.status(500).json({ ok: false, redirect: "/administracion" });
    }
    
});

module.exports = router;