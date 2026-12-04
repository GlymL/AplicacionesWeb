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
            css: "administracion-cursos.css",
            js: null
        }
    );
});

router.get("/matriculas", async (req, res) => {

    try {
        const matriculas = await pool.query("SELECT m.id_matricula, m.fecha_matricula, m.estado, u.id_usuario, u.email AS usuario_email, c.id_curso, c.nombre AS curso_nombre FROM matriculas m JOIN usuarios u ON m.id_usuario = u.id_usuario JOIN cursos c ON m.id_curso = c.id_curso;");
        
        res.status(200).render("administracion-matriculas",
        {
            titulo: "Administracion - Matriculas",
            css: "administracion-matriculas.css",
            js: "administracion-matriculas.js",
            matriculas
        }
    );
    } catch (error) {
        return res.status(500).json({ ok: false, redirect: "/administracion" });
    }

    
});

router.get("/usuarios", async (req, res) => {
    res.status(200).render("administracion-usuarios",
        {
            titulo: "Administracion - Usuarios",
            css: "administracion-usuarios.css",
            js: null
        }
    );
});

module.exports = router;