const express = require('express');
const router = express.Router();
const controller = require('../controllers/itemsController');

router.get('/', controller.listItems);
router.post('/', controller.createItem);

module.exports = router;