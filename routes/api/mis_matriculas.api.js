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
        // ! TODO comoprobar que la matrícula no exista antes
        const session = req.session.user;
        const body = req.body;


        const existe = await pool.query("SELECT id_usuario, id_curso, estado FROM matriculas WHERE id_usuario = ? AND id_curso = ?", [session.id, body.id_curso]);
        
        if(existe.length != 0 && existe[0].estado == 'activa')
            return res.status(400).json({ ok: false, error: "La matricula asociada a este curso ya existe y está activa" });

        if(existe.length != 0 && existe[0].estado != "activa"){
            await pool.query("UPDATE matriculas SET estado = 'activa' WHERE id_usuario = ? AND id_curso = ?", [session.id, body.id_curso]);
            return res.status(200).json({ ok: true, mensaje: "La matricula ha sido reactivada" });
        }else
            await pool.query("INSERT INTO matriculas (id_usuario, id_curso, fecha_matricula, estado) VALUES (?, ?, NOW(), 'activa')", [session.id, body.id_curso]);

        res.status(201).json({
            mensaje: "Matrícula creada correctamente",
        });
    } catch (error){
            console.error("Error creando matricula:", error);
            res.status(500).send("Error creando matriculas");
    }
})

router.delete("/", async (req, res) =>{

    try{
        const body = req.body;

        const existe = await pool.query("SELECT id_matricula FROM matriculas WHERE id_matricula = ?", body.id_matricula);
        if(existe == undefined)
            throw new Error("Esta matrícula no existe");

        console.log(existe);
        
        await pool.query("UPDATE matriculas SET estado = 'cancelada' WHERE id_matricula = ?", body.id_matricula);

        res.status(204).send();

    }catch (error){
        console.error("Error borrando matricula:", error);
        res.status(500).send("Error borrando matriculas");
    }

})


module.exports = router;