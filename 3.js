const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let etudiants = [
    { id: 1, nom: 'Dupont', prenom: 'Jean', age: 20 },
    { id: 2, nom: 'Martin', prenom: 'Marie', age: 22 }
];

app.get('/etudiants', (req, res) => {
    res.json(etudiants);
});

app.get('/etudiants/:id', (req, res) => {
    const etudiant = etudiants.find(e => e.id === parseInt(req.params.id));
    if (!etudiant) {
        return res.status(404).json({ message: 'Étudiant non trouvé' });
    }
    res.json(etudiant);
});

app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});