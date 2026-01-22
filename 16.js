// middleware/validation.js
const validateEtudiant = (req, res, next) => {
    const { nom, prenom, age, telephone, sexe } = req.body;
    
    const errors = [];

    if (!nom || nom.trim().length < 2) {
        errors.push('Le nom doit contenir au moins 2 caractères');
    }

    if (!prenom || prenom.trim().length < 2) {
        errors.push('Le prénom doit contenir au moins 2 caractères');
    }

    if (!age || age < 16 || age > 100) {
        errors.push('L\'âge doit être entre 16 et 100 ans');
    }

    if (!telephone || !/^0[1-9][0-9]{8}$/.test(telephone)) {
        errors.push('Le téléphone doit être au format français (10 chiffres commençant par 0)');
    }

    if (!sexe || !['M', 'F'].includes(sexe.toUpperCase())) {
        errors.push('Le sexe doit être M ou F');
    }

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    next();
};

module.exports = { validateEtudiant };