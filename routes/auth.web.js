const express = require("express");
const { pool } = require("../DB/mariadb");
const router = express.Router();

router.get("/", async (req, res) => {
    res.status(200).render("index", {
        css: "index.css"
    });
});

router.get("/signup", async (req, res) => {
    res.status(200).render("signup",
        {
            titulo: "Signup",
            css: "login.css",
            js: "signup.js"
        }
    );
});

router.post("/signup", async (req, res) => {
    try{
        const { nombre, email, password, repeat } = req.body;
        
        if (nombre.trim() == "" || email.trim() == "" || password.trim() == "" || repeat.trim() == ""){
            return res.status(400).json({ ok: false, error: "Porfavor rellena todos los campos"})
        }

        // Comprobar que no existe el email en la Base de datos
        const users = await pool.query("SELECT id_usuario, email FROM usuarios WHERE email = ? ", [email]);
        
        if(users.length > 0){
            return res.status(400).json({ ok: false, error: "El email ya tiene una cuenta"});
        }

        if(password != repeat){
            return res.status(400).json({ ok: false, error: "Las contraseñas no son iguales"});
        }
        // Puede ponerse la encriptacioin aqui para la contraseña se hara con un hash o algo de ese estilo

        pool.query("INSERT INTO usuarios (nombre, email, password) VALUES (?,?,?)", [nombre, email, password]);

        return res.status(200).json({ ok: true, redirect: "/login" });
    } catch (error) {
        console.error("Error en el login:", error);
        return res.status(500).json({ ok: false, error: "Error interno del servidor" });
    }
});

router.get("/login", async (req, res) => {
    res.status(200).render("login",
        {
            titulo: "Login",
            css: "login.css",
            js : "login.js"
        }
    );
});

router.post("/login", async (req, res) => {
    try{
        const { email, password } = req.body;

        if (email.trim() == "" || password.trim() == ""){
            return res.status(400).json({ ok: false, error: "Porfavor rellena todos los campos"})
        }

        const rows = await pool.query("SELECT id_usuario, nombre, email, password, rol, activo FROM usuarios WHERE email = ?", [email]);

        if (rows.length != 1) {
            return res.status(401).json({ 
                ok: false,
                error: "Email o contraseña son incorrectas"
            });
        }

        const user = rows[0];
        console.log(user);
        if(user.password !== password){
            return res.status(401).json({ 
                ok: false, 
                error: "Email o contraseña son incorrectas"
             });
        }

        if(user.activo == 0){
            return res.status(401).json({ 
                ok: false, 
                error: "El usuario esta inactivo"
             });;
        }
        
        // Guardamos en la sesion
        req.session.user = {
        id: user.id_usuario,
        nombre: user.nombre,
        email: user.email,
        rol: user.rol
        };

        return res.status(200).json({ ok: true, redirect: "/" });
    } catch (error) {
        console.error("Error en el login:", error);
        return res.status(500).json({ ok: false, error: "Error interno del servidor" });
    }
});

router.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
});

module.exports = router;