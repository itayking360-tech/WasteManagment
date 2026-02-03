// server/routes/ExpenseRoutes.js
const express = require('express');
const router = express.Router();

const { createExpense, getExpensesByUser, getExpenseById } = require('../controllers/ExpenseController');
const authenticateJWT = require('../middleware');

// יצירת הוצאה חדשה (מוגן)
router.post('/', authenticateJWT, createExpense);

// שליפת כל ההוצאות של משתמש (מוגן)
router.get('/user/:userId', authenticateJWT, getExpensesByUser);

// שליפת הוצאה ספציפית לפי id (מוגן)
router.get('/:expenseId', authenticateJWT, getExpenseById);

module.exports = router;
