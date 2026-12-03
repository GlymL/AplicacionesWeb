const multer = require("multer");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto"); // Sirve para generar hexadecimales aleatorios en este caso

function esFechaValida(valor) {
    if (!valor) return false;
    const fecha = new Date(valor);
    return !Number.isNaN(fecha.getTime());
}

// Configuración de Multer
const uploadConfig = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
    fileFilter: (req, file, cb) => {
        const mimes = ["image/jpeg", "image/png", "image/webp"];
        const exts = [".jpg", ".jpeg", ".png", ".webp"];
        const ext = path.extname(file.originalname).toLowerCase();

        if (mimes.includes(file.mimetype) && exts.includes(ext)) {
            cb(null, true);
        } else {
            cb(new Error("Solo se permiten imágenes JPG, PNG o WEBP."));
        }
    }
});

// Middleware para subir imagenes
function subirImagen(nombreCampo = "img") {
    return (req, res, next) => {
        uploadConfig.single(nombreCampo)(req, res, (err) => {
            if (err instanceof multer.MulterError) {
                // Errores propios de Multer (ej: límite de tamaño o nombre de campo incorrecto)
                if (err.code === "LIMIT_FILE_SIZE") {
                    return res.status(400).json({ ok: false, error: "La imagen supera el tamaño máximo permitido (2MB)." });
                }
                return res.status(400).json({ ok: false, error: `Error al subir archivo: ${err.message}` });
            } else if (err) {
                // Otros errores
                return res.status(400).json({ ok: false, error: err.message });
            }
            next();
        });
    };
}

// Función reutilizable para guardar el archivo en disco cuando ya tienes el ID
function guardarImagen(file, subcarpeta, prefijo,) {
    const destino = path.resolve("public/IMG", subcarpeta);
    fs.mkdirSync(destino, { recursive: true });

    const timestamp = Date.now();
    const aleatorio = crypto.randomBytes(2).toString("hex");
    const ext = path.extname(file.originalname).toLowerCase();


    const nombreArchivo = `${prefijo}_${timestamp}_${aleatorio}${ext}`;
    const rutaCompleta = path.join(destino, nombreArchivo);

    fs.writeFileSync(rutaCompleta, file.buffer);

    return `/IMG/${subcarpeta}/${nombreArchivo}`;
}

async function borrarImagen(rutaRelativa) {
    if (!rutaRelativa) return;
    const rutaFisica = path.join(path.resolve("public"), rutaRelativa);
    await fs.promises.unlink(rutaFisica).catch(() => {}); // Ignora el error si el archivo ya no existe
}

module.exports = {
    esFechaValida,
    subirImagen,
    guardarImagen,
    borrarImagen
};