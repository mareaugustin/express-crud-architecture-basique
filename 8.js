const express = require('express');
const mysql = require('mysql2');
const app = express();
const PORT = 3000;

app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'ecole'
});

db.connect((err) => {
    if (err) {
        console.error('Erreur de connexion:', err);
        return;
    }
    console.log('Connecté à la base de données MySQL');
});

// GET - Récupérer tous les étudiants
app.get('/etudiants', (req, res) => {
    const query = 'SELECT * FROM etudiants';
    
    db.query(query, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
});

// GET - Récupérer un étudiant par ID
app.get('/etudiants/:id', (req, res) => {
    const query = 'SELECT * FROM etudiants WHERE id = ?';
    
    db.query(query, [req.params.id], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: 'Étudiant non trouvé' });
        }
        res.json(results[0]);
    });
});

app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});