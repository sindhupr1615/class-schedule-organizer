const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { addClass, getClasses, deleteClass } = require('../controllers/classController');
router.get('/', auth, getClasses);
router.post('/', auth, addClass);
router.delete('/:id', auth, deleteClass);
module.exports = router;
