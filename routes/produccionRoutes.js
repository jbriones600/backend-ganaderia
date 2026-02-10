// backend/routes/produccionRoutes.js
const express = require('express');
const router = express.Router();
const produccionController = require('../controllers/produccionController');

// Ruta para registrar nueva producción (POST /api/produccion)
router.post('/', produccionController.createProduccion);

// Ruta para obtener el historial de un animal específico (GET /api/produccion/animal/123)
router.get('/animal/:animalId', produccionController.getProduccionPorAnimal);

module.exports = router;