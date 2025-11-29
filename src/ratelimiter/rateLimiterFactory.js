const TokenBucket = require('./tokenBucket');
const FixedWindow = require('./fixedWindow');
const TOKEN_BUCKET_CONFIG = require('./constants').TOKEN_BUCKET_CONFIG;
const FIXED_WINDOW_CONFIG = require('./constants').FIXED_WINDOW_CONFIG;

class RateLimiterFactory {
    constructor() {
        this.instances = new Map();
        this.ALGORITHMS = {
            TOKEN_BUCKET: {
                class: TokenBucket,
                config: TOKEN_BUCKET_CONFIG
            },
            FIXED_WINDOW: {
                class: FixedWindow,
                config: FIXED_WINDOW_CONFIG
            }
        };
    }
    getRateLimiter(algorithmType = 'TOKEN_BUCKET') {
        const upperType = algorithmType.toUpperCase();
        
        if (!this.ALGORITHMS[upperType]) {
            throw new Error(`Unknown algorithm: ${algorithmType}. Available: ${Object.keys(this.ALGORITHMS).join(', ')}`);
        }

        if (!this.instances.has(upperType)) {
            const { class: RateLimiterClass, config } = this.ALGORITHMS[upperType];
            this.instances.set(upperType, new RateLimiterClass(config));
        }

        return this.instances.get(upperType);
    }

    getAvailableAlgorithms() {
        return Object.keys(this.ALGORITHMS);
    }
}

module.exports = new RateLimiterFactory();

