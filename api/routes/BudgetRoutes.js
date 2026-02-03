// server/routes/BudgetRoutes.js
const express = require('express');
const router = express.Router();

const { createBudget, getBudget } = require('../controllers/BudgetController');
const authenticateJWT = require('../middleware');

// יצירת תקציב חדש (מוגן)
router.post('/', authenticateJWT, createBudget);

// שליפת תקציב עבור משתמש/חודש/קטגוריה (מוגן)
router.get('/:userId/:categoryId/:month/:year', authenticateJWT, getBudget);

module.exports = router;
