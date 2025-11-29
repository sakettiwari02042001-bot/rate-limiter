const express = require('express');
const router = express.Router();
const { rateLimiter, getAvailableAlgorithms } = require('./index');

router.post('/rate-limit', (req, res) => {
    const { userId, algorithm } = req.body;

    if (!userId) {
        return res.status(400).json({ 
            error: 'userId is required',
            availableAlgorithms: getAvailableAlgorithms()
        });
    }

    try {
        const isRateLimited = rateLimiter(userId, algorithm);

        if (isRateLimited) {
            return res.status(429).json({ 
                error: 'Rate limit exceeded',
                message: 'Too many requests. Please try again later.',
                userId: userId,
                algorithm: algorithm || 'TOKEN_BUCKET'
            });
        }

        res.json({ 
            success: true,
            message: 'Request allowed',
            userId: userId,
            algorithm: algorithm || 'TOKEN_BUCKET'
        });
    } catch (error) {
        return res.status(400).json({
            error: error.message,
            availableAlgorithms: getAvailableAlgorithms()
        });
    }
});

router.get('/algorithms', (req, res) => {
    res.json({
        algorithms: getAvailableAlgorithms()
    });
});

module.exports = router;

