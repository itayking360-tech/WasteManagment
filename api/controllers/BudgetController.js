const Budget = require('../models/BudgetModel');

module.exports = {

    // יצירת תקציב לחודש/קטגוריה
    createBudget: async (req, res) => {
        try {
            const { userId, categoryId, month, year, limit } = req.body;
            const budget = await Budget.create({ userId, categoryId, month, year, limit });
            res.json(budget);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // שליפת תקציב עבור משתמש/חודש/קטגוריה
    getBudget: async (req, res) => {
        try {
            const { userId, categoryId, month, year } = req.params;
            const budget = await Budget.findOne({ userId, categoryId, month, year });
            res.json(budget);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
};
