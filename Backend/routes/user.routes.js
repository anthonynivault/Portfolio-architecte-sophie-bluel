const express = require('express');
const router = express.Router();
const userCtrl = require('../controllers/users.controller');

// L'inscription publique est désactivée : ce portfolio n'a qu'un seul compte
// administrateur, créé automatiquement au démarrage (voir Backend/seed.js).
router.post('/login', userCtrl.login);

module.exports = router;
