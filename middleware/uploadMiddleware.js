// backend/middleware/uploadMiddleware.js
const multer = require('multer');
const path = require('path');

// Configuración del almacenamiento
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        // Decimos que los archivos se guarden en la carpeta 'uploads/'
        // Asegúrate de que esta carpeta 'uploads' exista en la raíz del backend
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        // Generamos un nombre único: timestamp + extensión original
        const uniqueSuffix = Date.now() + path.extname(file.originalname);
        cb(null, uniqueSuffix);
    }
});

// Filtro para aceptar solo imágenes
const fileFilter = (req, file, cb) => {
    // Aceptamos jpeg, jpg, png
    if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png' || file.mimetype === 'image/jpg') {
        cb(null, true);
    } else {
        cb(new Error('Formato de archivo no soportado. Solo se permiten imágenes (JPG, PNG).'), false);
    }
};

// Inicializamos multer con la configuración
const upload = multer({ 
    storage: storage,
    limits: {
        fileSize: 1024 * 1024 * 5 // Límite de 5MB
    },
    fileFilter: fileFilter
});

module.exports = upload;