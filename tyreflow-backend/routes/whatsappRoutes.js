const express = require('express');
const router = express.Router();
const { parseWhatsAppOrder } = require('../controllers/whatsappController');

router.post('/', parseWhatsAppOrder);

module.exports = router;