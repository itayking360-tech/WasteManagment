const Category = require('../models/CategoryModel');

module.exports = {

    // יצירת קטגוריה חדשה
    createCategory: async (req, res) => {
        try {
            const { userId, name, color } = req.body;
            const category = await Category.create({ userId, name, color });
            res.json(category);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // שליפת כל הקטגוריות של משתמש
    getCategoriesByUser: async (req, res) => {
        try {
            const { userId } = req.params;
            const categories = await Category.find({ userId });
            res.json(categories);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
};
