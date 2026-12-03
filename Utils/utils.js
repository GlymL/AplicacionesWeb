const multer = require("multer");
const path = require("path");
const fs = require("fs");

export function esFechaValida(valor) {
    return valor instanceof Date && !Number.isNaN(valor.getTime()); 
}

export function crearUpload(subcarpeta = "", nombre, id) {
  const destino = path.resolve("public/IMG", subcarpeta);
  fs.mkdirSync(destino, { recursive: true });

  const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, destino),
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `${nombre}${id}${ext}`);
    }
  });

  const fileFilter = (req, file, cb) => {
    const mimes = ["image/jpeg", "image/png", "image/webp"];
    const exts = [".jpg", ".jpeg", ".png", ".webp"];
    const ext = path.extname(file.originalname).toLowerCase();

    if (mimes.includes(file.mimetype) && exts.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error("Solo se permiten imágenes JPG o PNG o WEBP."));
    }
  };

  return multer({
    storage,
    fileFilter,
    limits: { fileSize: 2 * 1024 * 1024 } // 2MB
  });
}
