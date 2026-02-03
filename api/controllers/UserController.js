const User = require('../models/UserModel');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.ACCESS_TOKEN_SECRET;

module.exports = {

    // יצירת משתמש אם לא קיים / התחברות + החזרת JWT
    createOrGetUser: async (req, res) => {
        try {
            const { firebaseUid, name, email, imageUrl } = req.body;

            let user = await User.findOne({ firebaseUid });
            if (!user) {
                user = await User.create({ firebaseUid, name, email, imageUrl });
            }

            // יצירת JWT
            const token = jwt.sign(
                { firebaseUid: user.firebaseUid, userId: user._id },
                JWT_SECRET,
                { expiresIn: '7d' }
            );

            res.json({ user, token });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // שליפת פרופיל משתמש לפי Firebase UID
    getUserProfile: async (req, res) => {
        try {
            const { uid } = req.params;
            const user = await User.findOne({ firebaseUid: uid });
            if (!user) return res.status(404).json({ error: 'User not found' });

            res.json(user);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
};
