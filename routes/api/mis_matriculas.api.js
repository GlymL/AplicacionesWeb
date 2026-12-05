const express = require("express");
const { pool } = require("../../DB/mariadb");
const { route } = require("../mis_matriculas.web");
const router = express.Router();

router.get("/", async (req, res) => {
    // TODO -> recordar cambiar de * a los campos
    const cursos = await pool.query("SELECT id_matricula, id_usuario, id_curso, fecha_matricula, estado FROM matriculas");
    res.json(cursos);
})

router.post("/", async (req, res) => {

    try{
        const session = req.session.user;
        const { id_curso } = req.body;


        const existe = await pool.query("SELECT m.id_curso, m.estado AS matricula_estado, c.plazas, m.id_usuario, c.estado AS curso_estado FROM cursos c LEFT JOIN matriculas m ON c.id_curso = m.id_curso WHERE m.id_usuario = ? AND m.id_curso = ? GROUP BY m.id_curso;", [session.id, id_curso]);
        const cursos = await pool.query("SELECT c.plazas, COUNT(m.id_matricula) AS num_matriculas FROM cursos c LEFT JOIN matriculas m ON c.id_curso = m.id_curso AND m.estado = 'activa' WHERE c.id_curso = ?;", [id_curso]);

        if(cursos.length != 1)
            return res.status(400).json({ ok: false, error: `No existe el curso con id ${id_curso}` });

        if(existe.length != 0 && existe[0].matriculas_estado == 'activa')
            return res.status(400).json({ ok: false, error: "La matricula asociada a este curso ya existe y está activa" });

        if(cursos[0].num_matriculas >= cursos[0].plazas)
            return res.status(400).json({ ok: false, error: "No hay plazas disponibles en este curso"});

        else if(existe.length != 0 && existe[0].matriculas_estado != "activa"){
            await pool.query("UPDATE matriculas SET estado = 'activa' WHERE id_usuario = ? AND id_curso = ?", [session.id, id_curso]);
            return res.status(200).json({ ok: true, 
                mensaje: "La matricula ha sido reactivada" 
            });
        }else
            await pool.query("INSERT INTO matriculas (id_usuario, id_curso, fecha_matricula, estado) VALUES (?, ?, NOW(), 'activa')", [session.id, id_curso]);

        res.status(201).json({
            mensaje: "Matrícula creada correctamente",
        });
    } catch (error){
            console.error("Error creando matricula:", error);
            res.status(500).send("Error creando matriculas");
    }
})

router.put("/", async (req, res) => {
    try {

        const user = req.session?.user;

        if (!user) {
            return res.status(401).json({ ok: false, error: "No hay sesión iniciada" });
        }

        const { id } = user;
        const { id_curso } = req.body;

        if (!id_curso) {
            return res.status(400).json({ ok: false, error: "Falta id_curso" });
        }

        console.log([id_curso, id]);

        const existe = await pool.query(
            "SELECT id_matricula FROM matriculas WHERE id_curso = ? AND id_usuario = ?",
            [id_curso, id]
        );

        if (existe.length === 0) {
            return res.status(404).json({ ok: false, error: "Esta matrícula no existe" });
        }

        console.log(existe[0].id_matricula);

        await pool.query(
            "UPDATE matriculas SET estado = 'cancelada' WHERE id_matricula = ?",
            [existe[0].id_matricula]
        );

        return res.status(200).json({ ok: true, mensaje: "Matrícula cancelada" });
    } catch (error) {
        console.error("Error cancelando matrícula:", error);
        return res.status(500).json({ ok: false, error: "Error cancelando matrícula" });
    }
});

module.exports = router;