// routes/etudiants.js - Version finale
const express = require('express');
const router = express.Router();
const etudiantsController = require('../controllers/dd/etudiantsController');
const { validateEtudiant } = require('../middleware/validation');

// Routes
router.get('/', etudiantsController.getAll);
router.get('/:id', etudiantsController.getById);

router.post('/', validateEtudiant, etudiantsController.create);


router.put('/:id', validateEtudiant, etudiantsController.update);


router.delete('/:id', etudiantsController.delete);

module.exports = router;