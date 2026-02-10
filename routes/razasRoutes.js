// backend/routes/razasRoutes.js
const express = require('express');
const router = express.Router();
// Importamos el controlador que acabamos de actualizar
const razasController = require('../controllers/razasController');

// Definimos la ruta GET que espera un parámetro :especieId
// Esto manejará URLs como: /api/razas/1, /api/razas/5, etc.
router.get('/:especieId', razasController.getRazasPorEspecie);

module.exports = router;