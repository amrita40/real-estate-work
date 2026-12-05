const express = require('express');
const cors = require('cors');
const { createChatResponse } = require('../utils/propertyChat');

const router = express.Router();

router.use(cors());

router.post('/', (req, res) => {
    const { message } = req.body || {};

    if (typeof message !== 'string' || message.trim().length === 0) {
        return res.status(400).json({
            error: 'Please provide a non-empty message.',
        });
    }

    return res.status(200).json(createChatResponse(message.trim()));
});

module.exports = router;
