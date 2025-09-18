const express = require('express');
const router = express.Router();

const homeController = require('../controllers/homeController');
const petsController = require('../controllers/petsController');
const authController = require('../controllers/authController');

// Rotas principais
router.get('/', petsController.home);
router.get('/contato', homeController.contato);
router.get('/animais', petsController.listarPets);
router.get('/results', petsController.searchPets); // já existe
router.get('/buscar', petsController.buscarPets);  // 🔹 nova rota de busca
router.get('/ongs', petsController.listarOngs);

// Rotas de pets
router.get('/pet/:id', petsController.petDetalhes);

// Rotas de autenticação
// router.get('/login', authController.showLogin);
// router.get('/register', authController.showRegister);
// router.get('/forgot-password', authController.showForgotPassword);
// router.get('/logout', authController.logout);

// router.post('/login', authController.login);
// router.post('/register', authController.register);
// router.post('/reset-password', authController.resetPassword);

module.exports = router;
