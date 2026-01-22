
const etudiantsController = {
    // Récupérer tous les étudiants
    getAll: (req, res) => {
        const query = 'SELECT * FROM etudiants';
        
        req.db.query(query, (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json(results);
        });
    },

    // Récupérer un étudiant par ID
    getById: (req, res) => {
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
    },

    // Créer un étudiant
    create: (req, res) => {
        const { nom, prenom, age, telephone, sexe } = req.body;
        
        if (!nom || !prenom || !age || !telephone || !sexe) {
            return res.status(400).json({ message: 'Tous les champs sont requis' });
        }

        const query = 'INSERT INTO etudiants (nom, prenom, age, telephone, sexe) VALUES (?, ?, ?, ?, ?)';
        
        req.db.query(query, [nom, prenom, age, telephone, sexe], (err, result) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            
            req.db.query('SELECT * FROM etudiants WHERE id = ?', [result.insertId], (err, results) => {
                if (err) {
                    return res.status(500).json({ error: err.message });
                }
                res.status(201).json(results[0]);
            });
        });
    }
};

module.exports = etudiantsController;