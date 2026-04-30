// server/model/UserModel.js
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
    {
        firebaseUid: { type: String, required: true, unique: true },
        name: { type: String, required: false },
        email: { type: String },
        imageUrl: { type: String }
    },
    { timestamps: true }
);

module.exports = mongoose.model('User', UserSchema);