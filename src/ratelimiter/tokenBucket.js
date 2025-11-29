const BaseRateLimiter = require('./baseRateLimiter');

class TokenBucket extends BaseRateLimiter {
    constructor(config) {
        super('TOKEN_BUCKET', config);
        this.maxTokens = config.maxTokens || 3;
        this.refillRate = config.refillRate || 1;
        this.refillInterval = config.refillInterval || 10000;
        this.buckets = new Map();
    }

    isRateLimited(rateLimitRequest) {
        const userId = rateLimitRequest.userId;
        const now = Date.now();

        if (!this.buckets.has(userId)) {
            this.buckets.set(userId, {
                tokens: this.maxTokens,
                lastRefill: now
            });
        }

        const bucket = this.buckets.get(userId);
        const timeSinceLastRefill = now - bucket.lastRefill;
        const refills = Math.floor(timeSinceLastRefill / this.refillInterval);
        
        if (refills > 0) {
            bucket.tokens = Math.min(
                this.maxTokens,
                bucket.tokens + (refills * this.refillRate)
            );
            bucket.lastRefill = now;
        }

        if (bucket.tokens >= 1) {
            bucket.tokens -= 1; 
            return false;
        }

        return true;
    }
}

module.exports = TokenBucket;

