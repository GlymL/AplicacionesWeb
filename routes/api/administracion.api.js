const express = require("express");
const { pool } = require("../../DB/mariadb");
const router = express.Router();

router.delete("/matriculas", async (req, res) => {
    const { id_usuario, id_curso } = req.body;

    try {
        const usuarios = await pool.query("SELECT id_usuario FROM usuarios WHERE id_usuario = ?", [id_usuario]);
        const cursos = await pool.query("SELECT id_curso FROM cursos WHERE id_curso = ?", [id_curso]);

        if (usuarios.length != 1)
            return res.status(400).json({ ok: false, error: `El usuario con id ${id_usuario} no existe`});
        if (cursos.length != 1)
            return res.status(400).json({ ok: false, error: `El curso con id ${id_curso} no existe`});

        const matriculas = await pool.query("SELECT id_matricula FROM matriculas WHERE id_usuario = ? AND id_curso = ? AND NOT estado = 'cancelada' ", [id_usuario, id_curso]);

        if(matriculas.length != 1)
            return res.status(400).json({ ok: false, error: `La matricula del usuario con id ${id_usuario} y curso con id ${id_curso} no existe o ha sido cancelada` });

        await pool.query("UPDATE matriculas SET estado = 'cancelada' WHERE id_matricula = ?", [matriculas[0].id_matricula]);

        return res.status(200).json({ ok: true, mensaje: `Se ha cancelado la matricula correctamente` });
    } catch (error) {
        return res.status(500).json({ ok: false, error: "Error al eliminar la matricula" });
    }
});

module.exports = router;