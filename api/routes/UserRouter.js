// server/routes/UserRoutes.js
const express = require('express');
const router = express.Router();

const { createOrGetUser, getUserProfile } = require('../controllers/UserController');
const authenticateJWT = require('../middleware');

// התחברות / יצירת משתמש + החזרת JWT
router.post('/login', createOrGetUser);

// שליפת פרופיל משתמש + נקודות (מוגן)
router.get('/:uid', authenticateJWT, getUserProfile);

module.exports = router;
