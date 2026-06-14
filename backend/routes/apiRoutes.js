const express = require('express');
const router = express.Router();
const { 
    getHealth, 
    getStats,
    getMessages, 
    getMessageById,
    createMessage, 
    updateMessage,
    deleteMessage
} = require('../controllers/apiController');
const { validateMessageInput, validateIdParam } = require('../middleware/validation');

router.get('/health', getHealth);
router.get('/stats', getStats);

router.get('/messages', getMessages);
router.get('/messages/:id', validateIdParam, getMessageById);
router.post('/messages', validateMessageInput, createMessage);
router.put('/messages/:id', validateIdParam, validateMessageInput, updateMessage);
router.delete('/messages/:id', validateIdParam, deleteMessage);

module.exports = router;
