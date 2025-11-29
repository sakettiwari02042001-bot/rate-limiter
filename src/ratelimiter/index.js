const RateLimitRequest = require('./model');
const rateLimiterFactory = require('./rateLimiterFactory');

const rateLimiter = (userId, algorithmType = 'TOKEN_BUCKET') => {
    const rateLimitRequest = new RateLimitRequest(userId);
    const limiter = rateLimiterFactory.getRateLimiter(algorithmType);
    return limiter.isRateLimited(rateLimitRequest);
};

const getAvailableAlgorithms = () => {
    return rateLimiterFactory.getAvailableAlgorithms();
};

module.exports = {
    rateLimiter,
    getAvailableAlgorithms
};