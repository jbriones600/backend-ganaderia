// routes/especiesRoutes.js
const express = require('express');
const router = express.Router(); // Usamos el enrutador de Express

// Importamos el controlador que creamos en el paso anterior
const especiesController = require('../controllers/especiesController');

// Definimos la ruta GET raíz (/) para este grupo.
// Cuando se monte en server.js, esto equivaldrá a /api/especies/
router.get('/', especiesController.getEspecies);

module.exports = router;