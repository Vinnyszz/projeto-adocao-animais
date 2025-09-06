const express = require('express');
const router = express.Router();
const imagemController = require('../controllers/ImagemController');

router.get('/', imagemController.list);
router.post('/', imagemController.create);

module.exports = router