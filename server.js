const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const rateLimiterRoutes = require('./src/ratelimiter/route');

app.use('/api', rateLimiterRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});