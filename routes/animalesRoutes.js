// routes/animalesRoutes.js (ACTUALIZADO)
const express = require('express');
const router = express.Router();
const animalesController = require('../controllers/animalesController');

router.get('/', animalesController.getAnimales);
router.post('/', animalesController.createAnimal);
router.delete('/:id', animalesController.deleteAnimal);

// NUEVA RUTA: PUT para actualizar (ej: /api/animales/123)
router.put('/:id', animalesController.updateAnimal);

module.exports = router;