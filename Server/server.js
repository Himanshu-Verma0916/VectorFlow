const express = require('express');
const app = express();
require('dotenv').config();
const connectDB = require('./config/dbConnection');
const userRoutes = require('./routes/userRoutes');
const fileRoutes = require('./routes/uploadRoutes');
const chatRoutes = require('./routes/chatRoutes');

connectDB();
const https = require('https');
const fs = require('fs');
const PORT = process.env.PORT;
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const cors = require('cors');


const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(limiter);

// api endpoints
app.use('/api/user', require('./routes/userRoutes'));
app.use('/api/file', require('./routes/uploadRoutes'));
app.use('/api/chat', require('./routes/chatRoutes'));

app.get('/', (req, res) => {
    res.send('Welcome to the server');
});

if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, (err) => {
        if (!err) {
            console.log(`server is running on port ${PORT}`);
        }
    });
}

module.exports = app;

// npm install langchain pdf-parse    :AI + PDF Packages
//npm i openai : This library provides convenient access to the OpenAI REST API from TypeScript or JavaScript.