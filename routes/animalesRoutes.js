


// routes/animalesRoutes.js (ACTUALIZADO)
const express = require('express');
const router = express.Router();
const animalesController = require('../controllers/animalesController');
// IMPORTANTE: Asegúrate de que esta línea esté aquí  
const upload = require('../middleware/uploadMiddleware');

router.get('/', animalesController.getAnimales);

// --- NUEVA RUTA: Obtener detalles de un animal específico ---  
// GET /api/animales/5 (donde 5 es el ID)  
router.get('/:id', animalesController.getAnimalDetailsById);

//router.post('/', animalesController.createAnimal);
router.post('/', upload.single('foto'), animalesController.createAnimal);

router.put('/:id', upload.single('foto'), animalesController.updateAnimal);


router.delete('/:id', animalesController.deleteAnimal);

// NUEVA RUTA: PUT para actualizar (ej: /api/animales/123)
//router.put('/:id', animalesController.updateAnimal);

module.exports = router;