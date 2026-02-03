// server/model/BudgetModel.js
const mongoose = require('mongoose');

const BudgetSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
        month: { type: Number, required: true },
        year: { type: Number, required: true },
        limit: { type: Number, required: true } // סכום מקסימום לחודש
    },
    { timestamps: true }
);

module.exports = mongoose.model('Budget', BudgetSchema);
