// server.js
const express = require('express');
const mysql = require('mysql2');
const app = express();
const PORT = 3000;

app.use(express.json());

// Configuration DB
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

// Rendre la connexion disponible dans toutes les routes
app.use((req, res, next) => {
    req.db = db;
    next();
});

// Routes
app.use('/etudiants', require('./routes/etudiants'));

app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});