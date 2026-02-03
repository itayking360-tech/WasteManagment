// server/routes/CategoryRoutes.js
const express = require('express');
const router = express.Router();

const { createCategory, getCategoriesByUser } = require('../controllers/CategoryController');
const authenticateJWT = require('../middleware');

// יצירת קטגוריה חדשה (מוגן)
router.post('/', authenticateJWT, createCategory);

// שליפת כל הקטגוריות של משתמש (מוגן)
router.get('/:userId', authenticateJWT, getCategoriesByUser);

module.exports = router;
