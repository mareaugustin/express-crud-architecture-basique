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

// POST - Ajouter un étudiant
app.post('/etudiants', (req, res) => {
    const { nom, prenom, age, telephone, sexe } = req.body;
    
    if (!nom || !prenom || !age || !telephone || !sexe) {
        return res.status(400).json({ message: 'Tous les champs sont requis' });
    }

    const query = 'INSERT INTO etudiants (nom, prenom, age, telephone, sexe) VALUES (?, ?, ?, ?, ?)';
    
    db.query(query, [nom, prenom, age, telephone, sexe], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        
        // Récupérer l'étudiant nouvellement créé
        db.query('SELECT * FROM etudiants WHERE id = ?', [result.insertId], (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.status(201).json(results[0]);
        });
    });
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

app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});