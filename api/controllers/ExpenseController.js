const Expense = require('../models/ExpenseModel');

module.exports = {

    // יצירת הוצאה חדשה
    createExpense: async (req, res) => {
        try {
            // מקבלים category כמחרוזת מה-body
            const { userId, category, amount, description, date } = req.body;
            const expense = await Expense.create({ userId, category, amount, description, date });
            res.json(expense);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // שליפת כל ההוצאות של משתמש
    getExpensesByUser: async (req, res) => {
        try {
            const { userId } = req.params;
            // אין יותר populate('categoryId') - הקטגוריה כבר נמצאת כאן כמחרוזת
            const expenses = await Expense.find({ userId });
            res.json(expenses);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // שליפת הוצאה ספציפית לפי id
    getExpenseById: async (req, res) => {
        try {
            const { expenseId } = req.params;
            const expense = await Expense.findById(expenseId);
            if (!expense) return res.status(404).json({ error: 'Expense not found' });
            res.json(expense);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
};