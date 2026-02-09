const express = require('express');
const router = express.Router();
const ubicacionesController = require('../controllers/ubicacionesController');
router.get('/', ubicacionesController.getUbicaciones);
module.exports = router;