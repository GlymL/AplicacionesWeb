const express = require("express");
const { pool } = require("../../DB/mariadb");
const router = express.Router();

router.get("/", async (req, res) => {
    
    try {
        const query = req.query;

        if ( query['name'] != undefined ){
                
                const name = query['name'];
                
                const cursos = await pool.query("SELECT id_curso, id_docente, id_aula, nombre, descripcion, fecha_inicio, fecha_fin, horario, plazas, imagen, estado FROM cursos WHERE cursos.nombre LIKE '%" + name + "%';");
                
                res.status(200).json({
                    titulo: "Cursos",
                    cursos: cursos
                });
                
        } else if ( query['id'] != undefined ){
                
                const id = query['id'];
                
                const cursos = await pool.query("SELECT id_curso, id_docente, id_aula, nombre, descripcion, fecha_inicio, fecha_fin, horario, plazas, imagen, estado FROM cursos WHERE cursos.id_curso= " + id + ";");
                
                res.status(200).json({
                    titulo: "Cursos",
                    cursos: cursos
                });
                
            }else {
            const cursos = await pool.query("SELECT id_curso, id_docente, id_aula, nombre, descripcion, fecha_inicio, fecha_fin, horario, plazas, imagen, estado FROM cursos WHERE estado = 'activo'");
            res.json(cursos);
        }
    } catch (error) {
        console.error("Error fetching cursos:", error);
        res.status(500).send("Error loading cursos");
    }

})

module.exports = router;