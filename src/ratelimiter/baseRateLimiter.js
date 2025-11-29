class BaseRateLimiter {
    constructor(name, config) {
        if (this.constructor === BaseRateLimiter) {
            throw new Error('BaseRateLimiter is abstract and cannot be instantiated directly');
        }
        this.name = name;
        this.config = config;
    }

    /**
     * Check if a request should be rate limited
     * @param {RateLimitRequest} rateLimitRequest - The request to check
     * @returns {boolean} - true if rate limited, false if allowed
     */
    isRateLimited(rateLimitRequest) {
        throw new Error('isRateLimited() must be implemented by subclass');
    }

    /**
     * Get the name of this rate limiter algorithm
     * @returns {string}
     */
    getName() {
        return this.name;
    }
}

module.exports = BaseRateLimiter;

