// server/model/CategoryModel.js
const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        name: { type: String, required: true }, // לדוגמה: "אוכל"
        color: { type: String } // אופציונלי, לייצוג UI
    },
    { timestamps: true }
);

module.exports = mongoose.model('Category', CategorySchema);
