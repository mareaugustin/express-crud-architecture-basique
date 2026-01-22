// routes/etudiants.js
const express = require('express');
const router = express.Router();

// GET - Tous les étudiants
router.get('/', (req, res) => {
    const query = 'SELECT * FROM etudiants';
    
    req.db.query(query, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
});

// GET - Un étudiant par ID
router.get('/:id', (req, res) => {
    const query = 'SELECT * FROM etudiants WHERE id = ?';
    
    req.db.query(query, [req.params.id], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: 'Étudiant non trouvé' });
        }
        res.json(results[0]);
    });
});

module.exports = router;