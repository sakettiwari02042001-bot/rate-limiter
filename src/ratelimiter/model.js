
class RateLimitRequest {
    constructor(userId) {
        if (!userId || typeof userId !== 'string') {
            throw new Error('userId is required and must be a string');
        }
        this.userId = userId;
    }
}

module.exports = RateLimitRequest;