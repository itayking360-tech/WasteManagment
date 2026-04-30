// server/routes/BudgetRoutes.js
const express = require('express');
const router = express.Router();

const { createBudget, getBudget } = require('../controllers/BudgetController');
const authenticateJWT = require('../middleware');

// יצירת תקציב חדש (מוגן)
router.post('/', authenticateJWT, createBudget);

// מעכשיו מעבירים את שם הקטגוריה במקום ה-ID ב-URL
router.get('/:userId/:category/:month/:year', authenticateJWT, getBudget);

module.exports = router;