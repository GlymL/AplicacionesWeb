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
    res.status(200).render("administracion-cursos",
        {
            titulo: "Administracion",
            css: "administracion.css",
            js: null
        }
    );
});

router.get("/matriculas", async (req, res) => {
    res.status(200).render("administracion-matriculas",
        {
            titulo: "Administracion",
            css: "administracion-matriculas.css",
            js: null
        }
    );
});

router.get("/usuarios", async (req, res) => {
    res.status(200).render("administracion-usuarios",
        {
            titulo: "Administracion - Usuarios",
            css: "administracion-usuarios.css",
            js: null
        }
    );
});

module.exports = router;