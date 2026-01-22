const express = require('express');
const mysql = require('mysql2');
const app = express();
const PORT = 3000;

app.use(express.json());

const db = mysql.createConnection({
    host: '127.0.0.1',
    user: 'userdv',
    password: 'Letofe@1#',
    port : 4000,
    database: 'authuser '
});

db.connect((err) => {
    if (err) {
        console.error('Erreur de connexion:', err);
        return;
    }
    console.log('Connecté à la base de données MySQL');
});

// PUT - Modifier un étudiant
app.put('/etudiants/:id', (req, res) => {
    const { nom, prenom, age, telephone, sexe } = req.body;
    const etudiantId = req.params.id;

    const query = 'UPDATE etudiants SET nom = ?, prenom = ?, age = ?, telephone = ?, sexe = ? WHERE id = ?';
    
    db.query(query, [nom, prenom, age, telephone, sexe, etudiantId], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Étudiant non trouvé' });
        }
        
        // Récupérer l'étudiant modifié
        db.query('SELECT * FROM etudiants WHERE id = ?', [etudiantId], (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json(results[0]);
        });
    });
});

// DELETE - Supprimer un étudiant
app.delete('/etudiants/:id', (req, res) => {
    const etudiantId = req.params.id;

    const query = 'DELETE FROM etudiants WHERE id = ?';
    
    db.query(query, [etudiantId], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Étudiant non trouvé' });
        }
        res.json({ message: 'Étudiant supprimé avec succès' });
    });
});

app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});