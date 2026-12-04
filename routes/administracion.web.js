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
    res.status(200).render("administracion-cursos",
        {
            titulo: "Administracion - Cursos",
            css: "administracion-table.css",
            js: null
        }
    );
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