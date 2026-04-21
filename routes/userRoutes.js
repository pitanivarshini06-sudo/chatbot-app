const express = require('express');
const router = express.Router();

const { registerUser, loginUser } = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);

// Protected Route
router.get('/protected', authMiddleware, (req, res) => {
    res.json({
        message: 'Protected Data',
        user: req.user
    });
});

router.get('/test', (req, res) => {
    res.json({
        message: 'Public Data',
        user: req.user
    });
});

module.exports = router;
