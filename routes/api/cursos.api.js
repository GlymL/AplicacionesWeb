const express = require("express");
const { pool } = require("../../DB/mariadb");
const router = express.Router();

router.get("/", async (req, res) => {
    
    try {
        const query = req.query;

        if ( query['search'] != undefined ){
            const search = query['search'];
            
            const cursos = await pool.query("SELECT c.id_curso, c.id_docente, c.id_aula, c.nombre AS curso_nombre, c.descripcion, c.fecha_inicio, c.fecha_fin, c.horario, c.plazas, c.imagen, c.estado, a.nombre AS aula_nombre, a.edificio, a.planta FROM cursos c JOIN aulas a ON c.id_aula = a.id_aula WHERE c.nombre LIKE '%" + search + "%';");
            console.log(cursos);return res.status(200).json({
                titulo: "Cursos",
                cursos: cursos
            });   
        } else if ( query['id'] != undefined ){ 
            const id = query['id'];
            
            const cursos = await pool.query("SELECT c.id_curso, c.id_docente, c.id_aula, c.nombre AS curso_nombre, c.descripcion, c.fecha_inicio, c.fecha_fin, c.horario, c.plazas, c.imagen, c.estado, a.nombre AS aula_nombre, a.edificio, a.planta FROM cursos c JOIN aulas a ON c.id_aula = a.id_aula WHERE c.id_curso= " + id + ";");
            
            return res.status(200).json({ cursos: cursos });
        }else {
            const cursos = await pool.query("SELECT c.id_curso, c.id_docente, c.id_aula, c.nombre AS curso_nombre, c.descripcion, c.fecha_inicio, c.fecha_fin, c.horario, c.plazas, c.imagen, c.estado, a.nombre AS aula_nombre, a.edificio, a.planta FROM cursos c JOIN aulas a ON c.id_aula = a.id_aula WHERE c.estado = 'activo'");
            return res.status(200).json({ cursos });
        }
    } catch (error) {
        console.error("Error fetching cursos:", error);
        res.status(500).send("Error loading cursos");
    }

});

module.exports = router;