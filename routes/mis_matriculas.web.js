const express = require("express");
const { pool } = require("../DB/mariadb");
const router = express.Router();

router.get("/", async (req, res) => {

    const session = req.session.user;

    let matriculas = await pool.query("SELECT id_matricula, id_usuario, id_curso, fecha_matricula, estado FROM matriculas WHERE id_usuario = ?", session.id);

    // Comentario para mi. No usar forEach porque no espera a terminar la ejecución, así que si usas forEach asíncrono, sigue ejecutando el código de después sin esperar
    // Se puede hacer un promiseAll, pero me parece más claro de esta manera.
    for (const matricula of matriculas) {
        const nombre_curso = await pool.query(
            "SELECT nombre FROM cursos WHERE id_curso = ?", matricula.id_curso);

        matricula.nombre_curso = nombre_curso[0].nombre;
    }


    res.status(200).render("mis_matriculas",
        {
            titulo: "Mis matriculas",
            css:"mis_matriculas.css",
            js: "mis_matriculas.js",
            matriculas: matriculas
        }
    );
});

module.exports = router;