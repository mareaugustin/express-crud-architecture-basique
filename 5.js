const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let etudiants = [
    { id: 1, nom: 'Dupont', prenom: 'Jean', age: 20, telephone: '0123456789', sexe: 'M' },
    { id: 2, nom: 'Martin', prenom: 'Marie', age: 22, telephone: '0987654321', sexe: 'F' }
];
let nextId = 3;

// GET - Tous les étudiants
app.get('/etudiants', (req, res) => {
    res.json(etudiants);
});

// GET - Un étudiant par ID
app.get('/etudiants/:id', (req, res) => {
    const etudiant = etudiants.find(e => e.id === parseInt(req.params.id));
    if (!etudiant) {
        return res.status(404).json({ message: 'Étudiant non trouvé' });
    }
    res.json(etudiant);
});

// POST - Créer un étudiant
app.post('/etudiants', (req, res) => {
    const { nom, prenom, age, telephone, sexe } = req.body;
    
    if (!nom || !prenom || !age || !telephone || !sexe) {
        return res.status(400).json({ message: 'Tous les champs sont requis' });
    }

    const nouvelEtudiant = {
        id: nextId++,
        nom,
        prenom,
        age: parseInt(age),
        telephone,
        sexe
    };

    etudiants.push(nouvelEtudiant);
    res.status(201).json(nouvelEtudiant);
});

// PUT - Modifier un étudiant
app.put('/etudiants/:id', (req, res) => {
    const etudiant = etudiants.find(e => e.id === parseInt(req.params.id));
    if (!etudiant) {
        return res.status(404).json({ message: 'Étudiant non trouvé' });
    }

    const { nom, prenom, age, telephone, sexe } = req.body;
    
    if (nom) etudiant.nom = nom;
    if (prenom) etudiant.prenom = prenom;
    if (age) etudiant.age = parseInt(age);
    if (telephone) etudiant.telephone = telephone;
    if (sexe) etudiant.sexe = sexe;

    res.json(etudiant);
});

// DELETE - Supprimer un étudiant
app.delete('/etudiants/:id', (req, res) => {
    const index = etudiants.findIndex(e => e.id === parseInt(req.params.id));
    if (index === -1) {
        return res.status(404).json({ message: 'Étudiant non trouvé' });
    }

    etudiants.splice(index, 1);
    res.json({ message: 'Étudiant supprimé' });
});

app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});