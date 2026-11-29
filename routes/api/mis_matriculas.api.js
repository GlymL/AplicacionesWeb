const express = require("express");
const { pool } = require("../../DB/mariadb");
const { route } = require("../mis_matriculas.web");
const router = express.Router();

router.get("/", async (req, res) => {
    // TODO -> recordar cambiar de * a los campos
    const cursos = await pool.query("SELECT * FROM matriculas");
    res.json(cursos);
})

router.post("/", async (req, res) => {

    try{
        // ! TODO comoprobar que la matrícula no exista antes
    const session = req.session.user;
    const body = req.body;
    console.log(session);
    console.log(body.id_curso);
    const cursos = await pool.query("INSERT INTO matriculas (id_usuario, id_curso, fecha_matricula, estado) VALUES (?, ?, NOW(), 'activa')", [session.id, body.id_curso]);

        res.status(201).json({
            mensaje: "Matrícula creada correctamente",
            id_matricula: cursos.insertId.toString()
        });
    } catch (error){
            console.error("Error fetching docentes:", error);
            res.status(500).send("Error loading docentes");
    }
})

module.exports = router;