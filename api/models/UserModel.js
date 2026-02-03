// server/model/UserModel.js
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
    {
        firebaseUid: { type: String, required: true, unique: true }, // או סיסמה רגילה
        name: { type: String, required: true },
        email: { type: String },
        imageUrl: { type: String } // אופציונלי
    },
    { timestamps: true }
);

module.exports = mongoose.model('User', UserSchema);
