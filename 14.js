// routes/etudiants.js
const express = require('express');
const router = express.Router();
const etudiantsController = require('../controllers/etudiantsController');

// Routes
router.get('/', etudiantsController.getAll);
router.get('/:id', etudiantsController.getById);
router.post('/', etudiantsController.create);

module.exports = router;