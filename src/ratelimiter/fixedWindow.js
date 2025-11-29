const BaseRateLimiter = require('./baseRateLimiter');

class FixedWindow extends BaseRateLimiter {
    constructor(config) {
        super('FIXED_WINDOW', config);
        this.maxRequests = config.maxRequests || 3;
        this.windowSize = config.windowSize || 10000;
        this.windows = new Map()
    }

    isRateLimited(rateLimitRequest) {
        const userId = rateLimitRequest.userId;
        const now = Date.now();

        if (!this.windows.has(userId)) {
            this.windows.set(userId, {
                count: 0,
                windowStart: now
            });
        }

        const window = this.windows.get(userId);

        const timeSinceWindowStart = now - window.windowStart;
        if (timeSinceWindowStart >= this.windowSize) {
            window.count = 0;
            window.windowStart = now;
        }

        if (window.count >= this.maxRequests) {
            return true;
        }

        window.count += 1;
        return false;
    }
}

module.exports = FixedWindow;

