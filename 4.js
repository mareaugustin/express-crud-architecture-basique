const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let etudiants = [];
let nextId = 1;

// GET - Récupérer tous les étudiants
app.get('/etudiants', (req, res) => {
    res.json(etudiants);
});

// POST - Ajouter un étudiant
app.post('/etudiants', (req, res) => {
    const { nom, prenom, age } = req.body;
    
    if (!nom || !prenom || !age) {
        return res.status(400).json({ message: 'Nom, prénom et âge requis' });
    }

    const nouvelEtudiant = {
        id: nextId++,
        nom,
        prenom,
        age: parseInt(age)
    };

    etudiants.push(nouvelEtudiant);
    res.status(201).json(nouvelEtudiant);
});

app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});