const Expense = require('../models/ExpenseModel');
const User = require('../models/UserModel'); // חייבים לייבא את מודל המשתמש

module.exports = {
    createExpense: async (req, res) => {
        try {
            // ה-userId שמגיע מהאפליקציה הוא בעצם ה-firebaseUid
            const { userId, category, amount, description, date } = req.body;

            // 1. מוצאים את המשתמש במונגו לפי ה-UID של פיירבייס
            const user = await User.findOne({ firebaseUid: userId });
            if (!user) {
                return res.status(404).json({ error: 'User not found in database' });
            }

            // 2. משתמשים ב-_id האמיתי של מונגו ליצירת ההוצאה
            const expense = await Expense.create({ 
                userId: user._id, // כאן נכנס ה-ObjectId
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
            const { userId } = req.params; // שוב, זה ה-firebaseUid

            // מוצאים את המשתמש כדי לקבל את ה-_id שלו
            const user = await User.findOne({ firebaseUid: userId });
            if (!user) return res.status(404).json({ error: 'User not found' });

            // מחפשים הוצאות לפי ה-ObjectId
            const expenses = await Expense.find({ userId: user._id });
            res.json(expenses);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
};