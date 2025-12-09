const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/user');
const router = express.Router();

// Middleware to check if user is authenticated
function isAuthenticated(req, res, next) {
    if (req.session.user) {
        next();
    } else {
        res.status(401).json({ message: 'Unauthorized: Please log in.' });
    }
}

// Middleware for role-based authorization
function hasRole(role) {
    return (req, res, next) => {
        if (req.session.user && req.session.user.role === role) {
            next();
        } else {
            res.status(403).json({ message: 'Forbidden: You do not have the required permissions.' });
        }
    };
}

// Login
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findByUsername(username);
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        // Store user in session
        req.session.user = {
            id: user.id,
            username: user.username,
            role: user.role
        };

        res.json({ user: req.session.user });

    } catch (error) {
        res.status(500).json({ message: 'Server error during login.' });
    }
});


// Logout
router.post('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.status(500).json({ message: 'Could not log out, please try again.' });
        }
        res.clearCookie('connect.sid'); // Clears the session cookie
        res.json({ message: 'Logged out successfully.' });
    });
});

// A protected route example to check current user session
router.get('/me', isAuthenticated, (req, res) => {
    res.json({ user: req.session.user });
});


module.exports = {
    router,
    isAuthenticated,
    isAdmin: hasRole('admin'),
    isLeader: hasRole('leader'),
    isClerk: hasRole('clerk')
};
