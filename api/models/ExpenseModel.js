// server/model/ExpenseModel.js
const mongoose = require('mongoose');

const ExpenseSchema = new mongoose.Schema(
    {
        userId: { 
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'User', 
            required: true 
        },
        // שינוי מ-ObjectId ל-String עם הגדרת enum
        category: { 
            type: String, 
            required: true,
            enum: [
                'אוכל', 
                'תחבורה', 
                'בילויים', 
                'שכר דירה', 
                'חשבונות', 
                'קניות', 
                'בריאות', 
                'אחר'
            ],
            default: 'אחר'
        },
        amount: { 
            type: Number, 
            required: true 
        },
        description: { 
            type: String 
        },
        date: { 
            type: Date, 
            default: Date.now 
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Expense', ExpenseSchema);