const express = require('express');
const router = express.Router();
const ongsController = require('../controllers/ongsController');

router.get('/', ongsController.list);
router.get('/:id', ongsController.show);

module.exports = router