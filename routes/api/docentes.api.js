const express = require("express");
const { pool } = require("../../DB/mariadb");
const router = express.Router();

router.get("/", async (req, res) => {
    
    try {
        const query = req.query;

        if( query['search'] != undefined ){
            const search = query['search'];
            
            const docentes = await pool.query("SELECT id_docente, nombre, especialidad, telefono, email, foto FROM docentes WHERE nombre LIKE ?", [`%${search}%`]);
            return res.status(200).json({
                ok: true,
                docentes: docentes
            });   

        } else{
            const docentes = await pool.query("SELECT id_docente, nombre, especialidad, telefono, email, foto FROM docentes")
            return res.status(200).json({ 
                ok: true,
                docentes: docentes });
        }
    } catch (error) {
        console.error("Error fetching docentes:", error);
        res.status(500).json( {ok: false, error: "Error loading docentes"} );
    }
})

module.exports = router;