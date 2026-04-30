// server/model/BudgetModel.js
const mongoose = require('mongoose');

const BudgetSchema = new mongoose.Schema(
    {
        userId: { 
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'User', 
            required: true 
        },
        // שינוי מ-categoryId ל-category (מחרוזת עם enum)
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
            ]
        },
        month: { 
            type: Number, 
            required: true, 
            min: 1, 
            max: 12 
        },
        year: { 
            type: Number, 
            required: true 
        },
        limit: { 
            type: Number, 
            required: true 
        } // סכום מקסימום לחודש
    },
    { timestamps: true }
);

// יצירת אינדקס ייחודי כדי למנוע כפילויות (תקציב אחד בלבד לאותה קטגוריה באותו חודש למשתמש)
BudgetSchema.index({ userId: 1, category: 1, month: 1, year: 1 }, { unique: true });

module.exports = mongoose.model('Budget', BudgetSchema);