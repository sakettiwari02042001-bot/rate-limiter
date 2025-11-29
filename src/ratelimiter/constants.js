
const TOKEN_BUCKET_CONFIG = {
    maxTokens: 3,              
    refillRate: 1,             
    refillInterval: 10000      
};

const FIXED_WINDOW_CONFIG = {
    maxRequests: 3,            
    windowSize: 10000          
};
module.exports = {
    TOKEN_BUCKET_CONFIG,
    FIXED_WINDOW_CONFIG
};