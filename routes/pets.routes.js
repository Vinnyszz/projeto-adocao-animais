const express = require('express')
const router = express.router()
const petsController = require('../controllers/petsController')

router.get('/', petsController.list)
router.get('/:id', petsController.show)

module.exports = router