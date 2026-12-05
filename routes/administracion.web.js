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
        const cursos = await pool.query("SELECT c.id_curso, c.nombre AS curso_nombre, d.nombre AS docente_nombre, a.nombre AS aula_nombre, a.edificio, a.planta, c.fecha_inicio, c.fecha_fin, c.horario, c.plazas, COUNT(m.id_matricula) AS num_matriculas, c.estado FROM cursos c JOIN docentes d ON c.id_docente = d.id_docente JOIN aulas a ON c.id_aula = a.id_aula LEFT JOIN matriculas m ON c.id_curso = m.id_curso GROUP BY id_curso;");
        
        return res.status(200).render("administracion-cursos",
        {
            titulo: "Administracion - Cursos",
            css: "administracion-table.css",
            js: "administracion-cursos.js",
            cursos
        }
    );
    } catch (error) {
        return res.status(500).json({ ok: false, error: "Error al obtener datos", redirect: "/administracion" });
    }
});

router.get("/cursos/crear", async (req, res) => {
    try {
        const docentes = await pool.query("SELECT id_docente, nombre FROM docentes WHERE activo = 1;");
        const aulas = await pool.query("SELECT id_aula, nombre, edificio, planta, capacidad FROM aulas WHERE estado = 'activa'");

        return res.status(200).render("administracion-cursos-form",
        {
            titulo: "Administracion - Crear curso",
            css: "administracion-cursos-form.css",
            js: "administracion-cursos-form.js",
            curso: null,
            docentes,
            aulas
        }
    );
    } catch (error) {
        return res.status(500).json({ ok: false, error: "Error al obtener datos", redirect: "/administracion" });
    }
});

router.get("/cursos/modificar/:id", async (req, res) => {
    let id_curso = req.params.id;

    try {
        const cursos = await pool.query("SELECT id_curso, id_docente, id_aula, nombre, descripcion, fecha_inicio, fecha_fin, horario, plazas, imagen, estado FROM cursos WHERE id_curso = ?;", [id_curso]);

        if(cursos.length != 1)
            return res.status(400).json({ ok: false, error: "No exite el curso", redirect: "/administracion" });

        const docentes = await pool.query("SELECT id_docente, nombre FROM docentes WHERE activo = 1;");
        const aulas = await pool.query("SELECT id_aula, nombre, edificio, planta, capacidad FROM aulas WHERE estado = 'activa'");
        const matriculados = await pool.query("SELECT COUNT(id_matricula) AS num_matriculados FROM matriculas WHERE estado = 'activa' AND id_curso = ? GROUP BY id_curso;", [id_curso]);

        return res.status(200).render("administracion-cursos-form",
        {
            titulo: "Administracion - Crear curso",
            css: "administracion-cursos-form.css",
            js: "administracion-cursos-form.js",
            curso: cursos[0],
            docentes,
            aulas,
            num_matriculados: matriculados[0]?.num_matriculados ?? 0
        }
    );
    } catch (error) {
        return res.status(500).json({ ok: false, error: "Error al obtener datos", redirect: "/administracion" });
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
        return res.status(500).json({ ok: false, error: "Error al obtener datos", redirect: "/administracion" });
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
        return res.status(500).json({ ok: false, error: "Error al obtener datos", redirect: "/administracion" });
    }
    
});

module.exports = router;