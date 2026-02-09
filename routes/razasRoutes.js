const express = require('express');
const router = express.Router();
const razasController = require('../controllers/razasController');
router.get('/', razasController.getRazas);
module.exports = router;