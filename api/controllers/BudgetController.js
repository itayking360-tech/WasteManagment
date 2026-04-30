const Budget = require('../models/BudgetModel');

module.exports = {

    // יצירת תקציב לחודש/קטגוריה
    createBudget: async (req, res) => {
        try {
            // החלפנו categoryId ב-category (מחרוזת)
            const { userId, category, month, year, limit } = req.body;
            const budget = await Budget.create({ userId, category, month, year, limit });
            res.json(budget);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // שליפת תקציב עבור משתמש/חודש/קטגוריה
    getBudget: async (req, res) => {
        try {
            // החלפנו categoryId ב-category בפרמטרים
            const { userId, category, month, year } = req.params;
            const budget = await Budget.findOne({ userId, category, month, year });
            
            if (!budget) return res.status(404).json({ error: 'Budget not found' });
            
            res.json(budget);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
};