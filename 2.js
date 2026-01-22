const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Page d\'accueil');
});

app.get('/etudiants', (req, res) => {
    res.send('Liste des étudiants');
});

app.get('/etudiants/:id', (req, res) => {
    res.send(`Détails de l\'étudiant ${req.params.id}`);
});

app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});