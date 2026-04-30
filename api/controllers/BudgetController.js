const Budget = require('../models/BudgetModel');
const User = require('../models/UserModel'); // ייבוא מודל המשתמש הכרחי כאן

module.exports = {

    // יצירת תקציב לחודש/קטגוריה
    createBudget: async (req, res) => {
        try {
            const { userId, category, month, year, limit } = req.body;

            // 1. מציאת המשתמש במונגו לפי ה-UID של פיירבייס
            const user = await User.findOne({ firebaseUid: userId });
            if (!user) {
                return res.status(404).json({ error: 'User not found in database' });
            }

            // 2. יצירת התקציב עם ה-ObjectId האמיתי (user._id)
            const budget = await Budget.create({ 
                userId: user._id, 
                category, 
                month, 
                year, 
                limit 
            });

            res.json(budget);
        } catch (err) {
            // אם האינדקס הייחודי שהגדרנו במודל יזהה כפילות, זה יזרוק שגיאה לכאן
            res.status(500).json({ error: err.message });
        }
    },

    // שליפת תקציב עבור משתמש/חודש/קטגוריה
    getBudget: async (req, res) => {
        try {
            const { userId, category, month, year } = req.params;

            // 1. מציאת המשתמש לפי ה-UID
            const user = await User.findOne({ firebaseUid: userId });
            if (!user) return res.status(404).json({ error: 'User not found' });

            // 2. חיפוש התקציב לפי ה-ObjectId של המשתמש
            const budget = await Budget.findOne({ 
                userId: user._id, 
                category, 
                month, 
                year 
            });
            
            if (!budget) return res.status(404).json({ error: 'Budget not found' });
            
            res.json(budget);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
};