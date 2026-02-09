const express = require('express');
const router = express.Router();
const tiposEventoController = require('../controllers/tiposEventoController');
router.get('/', tiposEventoController.getTiposEvento);
module.exports = router;