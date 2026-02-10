// routes/eventosAnimalRoutes.js
const express = require('express');
const router = express.Router();
const eventosController = require('../controllers/eventosAnimalController');

// Ruta para registrar un nuevo evento (POST /api/eventos)
router.post('/', eventosController.createEvento);

// Ruta para obtener el historial de un animal específico (GET /api/eventos/animal/123)
router.get('/animal/:animalId', eventosController.getEventosPorAnimal);

module.exports = router;