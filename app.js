const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Routes
const userRoutes = require('./routes/userRoutes');
const chatRoutes = require('./routes/chatRouters');

app.use('/api/users', userRoutes);
app.use('/api/chats', chatRoutes);

module.exports = app;