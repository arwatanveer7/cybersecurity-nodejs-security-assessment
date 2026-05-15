const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const winston = require('winston');
require('dotenv').config();

// Routes
const postRoutes = require('./src/routes/posts');
const authRoutes = require('./src/routes/auth');
const categoriesRoutes = require('./src/routes/categories');
const userRoutes = require('./src/routes/users');
const uploadRoutes = require('./src/routes/upload');
const commentRoutes = require('./src/routes/comments');
const likeRoutes = require('./src/routes/likes');

const app = express();


// ================= LOGGING SETUP ================= //
const logger = winston.createLogger({
    level: 'info',
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),
    transports: [
        new winston.transports.Console(),
        new winston.transports.File({ filename: 'security.log' })
    ]
});

logger.info('Application started');


// ================= SECURITY MIDDLEWARE ================= //
app.use(cors());
app.use(helmet());
app.use(express.json());


// ================= REQUEST LOGGING ================= //
app.use((req, res, next) => {
    logger.info({
        method: req.method,
        url: req.url,
        time: new Date().toISOString()
    });
    next();
});


// ================= STATIC FILES ================= //
app.use('/uploads', express.static('uploads'));


// ================= ROUTES ================= //
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/categories', categoriesRoutes);
app.use('/api/users', userRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api', commentRoutes);
app.use('/api', likeRoutes);


// ================= TEST ROUTE ================= //
app.get('/', (req, res) => {
    res.send('Server is running securely...');
});


// ================= START SERVER ================= //
const port = process.env.APP_PORT || 3000;

app.listen(port, () => {
    logger.info(`Server running on port ${port}`);
});
