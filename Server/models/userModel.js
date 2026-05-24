const mongoose = require('mongoose');
require('dotenv').config();
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true,
    },
    profilePic: {
        type: String,
        default: 'https://i.pravatar.cc/300?img=12'
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);