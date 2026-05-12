const Expense = require('../models/ExpenseModel');
const User = require('../models/UserModel');

module.exports = {
    createExpense: async (req, res) => {
        try {
            const { userId, category, amount, description, date } = req.body;

            const user = await User.findOne({ firebaseUid: userId });
            if (!user) {
                return res.status(404).json({ error: 'User not found in database' });
            }

            const expense = await Expense.create({ 
                userId: user._id, 
                category, 
                amount, 
                description, 
                date 
            });

            res.json(expense);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    getExpensesByUser: async (req, res) => {
        try {
            const { userId } = req.params;

            const user = await User.findOne({ firebaseUid: userId });
            if (!user) return res.status(404).json({ error: 'User not found' });

            const expenses = await Expense.find({ userId: user._id });
            res.json(expenses);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // הפונקציה שהייתה חסרה:
    getExpenseById: async (req, res) => {
        try {
            const { expenseId } = req.params;
            
            const expense = await Expense.findById(expenseId);
            if (!expense) {
                return res.status(404).json({ error: 'Expense not found' });
            }
            
            res.json(expense);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
};