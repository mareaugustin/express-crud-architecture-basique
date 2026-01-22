// controllers/etudiantsController.js - Version complète
const etudiantsController = {
    getAll: (req, res) => {
        const query = 'SELECT * FROM etudiants ORDER BY created_at DESC';
        
        req.db.query(query, (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json({
                success: true,
                data: results,
                count: results.length
            });
        });
    },

    getById: (req, res) => {
        const query = 'SELECT * FROM etudiants WHERE id = ?';
        
        req.db.query(query, [req.params.id], (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            if (results.length === 0) {
                return res.status(404).json({ 
                    success: false,
                    message: 'Étudiant non trouvé' 
                });
            }
            res.json({
                success: true,
                data: results[0]
            });
        });
    },

    create: (req, res) => {
        const { nom, prenom, age, telephone, sexe } = req.body;

        const query = 'INSERT INTO etudiants (nom, prenom, age, telephone, sexe) VALUES (?, ?, ?, ?, ?)';
        
        req.db.query(query, [nom, prenom, age, telephone, sexe], (err, result) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            
            req.db.query('SELECT * FROM etudiants WHERE id = ?', [result.insertId], (err, results) => {
                if (err) {
                    return res.status(500).json({ error: err.message });
                }
                res.status(201).json({
                    success: true,
                    message: 'Étudiant créé avec succès',
                    data: results[0]
                });
            });
        });
    },

    update: (req, res) => {
        const { nom, prenom, age, telephone, sexe } = req.body;
        const etudiantId = req.params.id;

        const query = 'UPDATE etudiants SET nom = ?, prenom = ?, age = ?, telephone = ?, sexe = ? WHERE id = ?';
        
        req.db.query(query, [nom, prenom, age, telephone, sexe, etudiantId], (err, result) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            if (result.affectedRows === 0) {
                return res.status(404).json({ 
                    success: false,
                    message: 'Étudiant non trouvé' 
                });
            }
            
            req.db.query('SELECT * FROM etudiants WHERE id = ?', [etudiantId], (err, results) => {
                if (err) {
                    return res.status(500).json({ error: err.message });
                }
                res.json({
                    success: true,
                    message: 'Étudiant modifié avec succès',
                    data: results[0]
                });
            });
        });
    },

    delete: (req, res) => {
        const etudiantId = req.params.id;

        const query = 'DELETE FROM etudiants WHERE id = ?';
        
        req.db.query(query, [etudiantId], (err, result) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            if (result.affectedRows === 0) {
                return res.status(404).json({ 
                    success: false,
                    message: 'Étudiant non trouvé' 
                });
            }
            res.json({
                success: true,
                message: 'Étudiant supprimé avec succès'
            });
        });
    }
};

module.exports = etudiantsController;