const express = require("express");
const { pool } = require("../../DB/mariadb");
const router = express.Router();

const { esFechaValida, subirImagen, guardarImagen, borrarImagen } = require("../../Utils/utils");

router.get("/", async (req, res) => {
    
    try {
        const query = req.query;

        if ( query['search'] != undefined ){
            const search = query['search'];
            
            const cursos = await pool.query("SELECT c.id_curso, c.id_docente, c.id_aula, c.nombre AS curso_nombre, c.descripcion, c.fecha_inicio, c.fecha_fin, c.horario, c.plazas, c.imagen, c.estado, a.nombre AS aula_nombre, a.edificio, a.planta FROM cursos c JOIN aulas a ON c.id_aula = a.id_aula WHERE c.nombre LIKE ?", [`%`+search+`%`]);
            console.log(cursos);
            return res.status(200).json({ ok: true, cursos: cursos });   
        } else if ( query['id'] != undefined ){ 
            const id = query['id'];
            
            const cursos = await pool.query("SELECT c.id_curso, c.id_docente, c.id_aula, c.nombre AS curso_nombre, c.descripcion, c.fecha_inicio, c.fecha_fin, c.horario, c.plazas, c.imagen, c.estado, a.nombre AS aula_nombre, a.edificio, a.planta FROM cursos c JOIN aulas a ON c.id_aula = a.id_aula WHERE c.id_curso= ?", [id]);
            
            return res.status(200).json({ ok: true, cursos: cursos });
        }else {
            const cursos = await pool.query("SELECT c.id_curso, c.id_docente, c.id_aula, c.nombre AS curso_nombre, c.descripcion, c.fecha_inicio, c.fecha_fin, c.horario, c.plazas, c.imagen, c.estado, a.nombre AS aula_nombre, a.edificio, a.planta FROM cursos c JOIN aulas a ON c.id_aula = a.id_aula WHERE c.estado = 'activo'");
            return res.status(200).json({ ok: true, cursos: cursos });
        }
    } catch (error) {
        console.error("Error fetching cursos:", error);
        res.status(500).json({ ok: false, error: "Error loading cursos" });
    }

});

/* --- CRUD --- */
router.get("/:id", async (req, res) => {
    try {
        let id_curso = req.params.id;
        console.log(id_curso);
        const rows = await pool.query("SELECT c.id_curso, c.id_docente, c.id_aula, c.nombre AS curso_nombre, c.descripcion, c.fecha_inicio, c.fecha_fin, c.horario, c.plazas, c.imagen, c.estado, a.nombre AS aula_nombre, a.edificio, a.planta, d.nombre, d.email, d.telefono, d.especialidad, d.foto FROM cursos c JOIN aulas a ON c.id_aula = a.id_aula JOIN docentes d ON c.id_docente = d.id_docente WHERE c.id_curso = ?", [id_curso]);

        if(rows.length <= 0){
            return res.status(400).json({ ok: false, error: `No existe el curso con id ${id_curso}` });
        }

        return res.status(200).json({ ok: true, curso: rows[0] });
    } catch (error) {
        console.error("Error fetching cursos:", error);
        res.status(500).json({ ok: false, error: `Error loading curso con id ${id}` });
    }
});

router.post("/", subirImagen("img"), async (req, res) => {
    const { id_docente, id_aula, nombre, descripcion, fecha_inicio, fecha_fin, horario, plazas } = req.body;

    try {
        if(!nombre?.trim() || !descripcion?.trim() || !horario?.trim()){
            return res.status(400).json({ ok: false, error: `Porfavor rellena todos los campos para crear el curso`});
        }

        if(!esFechaValida(fecha_inicio) || !esFechaValida(fecha_fin))
            return res.status(400).json({ ok: false, error: `La fecha de inicio o fin no son validas`});

        if (new Date(fecha_fin) < new Date(fecha_inicio))
            return res.status(400).json({ ok: false, error: "La fecha de fin no puede ser anterior a la fecha de inicio" });


        const docentes = await pool.query("SELECT id_docente FROM docentes WHERE id_docente = ?", [id_docente]);
        const aulas = await pool.query("SELECT id_aula FROM aulas WHERE id_aula = ?", [id_aula]);

        if(docentes.length <= 0)
            return res.status(400).json({ ok: false, error: `El docente con id ${id_docente} no existe`});
        if(aulas.length <= 0)
            return res.status(400).json({ ok: false, error: `El aula con id ${id_aula} no existe` });

        // Guardamos imagen
        const rutaImagen = guardarImagen(req.file, "cursos", "curso");

        const resultado = await pool.query(`INSERT INTO cursos (id_docente, id_aula, nombre, descripcion, fecha_inicio, fecha_fin, horario, plazas, imagen, estado) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'activo')`, [id_docente, id_aula, nombre.trim(), descripcion.trim(), fecha_inicio, fecha_fin, horario.trim(), plazas, rutaImagen]);

        return res.status(200).json({ ok: true, mensaje: `Curso creado correctamente con id ${resultado.insertId}` });
    } catch (error) {
        console.error("Error fetching cursos:", error);
        res.status(500).json({ ok: false, error: "Error al crear curso" });
    }

});

router.delete("/", async (req, res) => {
    const { id_curso } = req.body;

    try {
        const cursos = await pool.query("SELECT id_curso, estado FROM cursos WHERE id_curso = ?", [id_curso]);

        if (cursos.length !== 1) {
            return res.status(400).json({ ok: false, error: `No existe el curso con id ${id_curso}` });
        }

        if (cursos[0].estado === "inactivo") {
            return res.status(400).json({ ok: false, error: "El curso ya está inactivo" });
        }

        await pool.query("UPDATE cursos SET estado = 'inactivo' WHERE id_curso = ?", [id_curso]);

        return res.status(200).json({ ok: true, mensaje: "Curso desactivado correctamente" });

    } catch (error) {
        console.error("Error al desactivar curso:", error);
        return res.status(500).json({ ok: false, error: "Error al eliminar curso" });
    }
});

router.put("/:id", subirImagen("img"), async (req, res) => {
    const id_curso = req.params.id;
    const { id_docente, id_aula, nombre, descripcion, fecha_inicio, fecha_fin, horario, plazas, estado } = req.body;

    try {
        const cursos = await pool.query("SELECT id_curso, imagen, estado FROM cursos WHERE id_curso = ?", [id_curso]);
        if (cursos.length !== 1) {
            return res.status(404).json({ ok: false, error: `No existe el curso con id ${id_curso}` });
        }

        const curso = cursos[0];

        if (!nombre?.trim() || !descripcion?.trim() || !horario?.trim() || !plazas) {
            return res.status(400).json({ ok: false, error: "Por favor rellena todos los campos obligatorios" });
        }

        if (!esFechaValida(fecha_inicio) || !esFechaValida(fecha_fin)) {
            return res.status(400).json({ ok: false, error: "La fecha de inicio o fin no son válidas" });
        }

        if (new Date(fecha_fin) < new Date(fecha_inicio)) {
            return res.status(400).json({ ok: false, error: "La fecha de fin no puede ser anterior a la de inicio" });
        }

        const docentes = await pool.query("SELECT id_docente FROM docentes WHERE id_docente = ?", [id_docente]);
        const aulas = await pool.query("SELECT id_aula FROM aulas WHERE id_aula = ?", [id_aula]);

        if (docentes.length <= 0) {
            return res.status(400).json({ ok: false, error: `El docente con id ${id_docente} no existe` });
        }
        if (aulas.length <= 0) {
            return res.status(400).json({ ok: false, error: `El aula con id ${id_aula} no existe` });
        }

        // En caso de no recibir imagen ponemos la anterior
        let rutaImagenFinal = curso.imagen;

        if (req.file)
            rutaImagenFinal = guardarImagen(req.file, "cursos", "curso");

        // Si se cambia el estado se actualiza
        const estadoFinal = estado || curso.estado;

        await pool.query(
            `UPDATE cursos 
             SET id_docente = ?, id_aula = ?, nombre = ?, descripcion = ?, 
                 fecha_inicio = ?, fecha_fin = ?, horario = ?, plazas = ?, imagen = ?, estado = ?
             WHERE id_curso = ?`,
            [id_docente, id_aula, nombre.trim(), descripcion.trim(), fecha_inicio, fecha_fin, horario.trim(), plazas, rutaImagenFinal, estadoFinal, id_curso]
        );

        // Borramos solo al final la imagen para evitar que si falla la modificación se borre la antigua
        if (req.file && curso.imagen) {
            await borrarImagen(curso.imagen);
        }

        return res.status(200).json({ ok: true, mensaje: `Curso actualizado correctamente con id ${id_curso}` });

    } catch (error) {
        console.error("Error al actualizar curso:", error);
        return res.status(500).json({ ok: false, error: "Error interno al actualizar el curso" });
    }
});

module.exports = router;