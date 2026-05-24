const User = require('../models/userModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Generate Token

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' })
};

// cookie options
const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
}

// Register user

const registerUser = async (req, res) => {
    try {
        const { name, email, password, profilePic } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: "All fields required" });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({ success: false, message: "User already exists" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPass = await bcrypt.hash(password, salt);

        const user = await User.create({ name, email, password: hashedPass, profilePic });

        const token = generateToken(user._id);

        // send cookie
        res.cookie('token', token, cookieOptions).status(201).json({ success: true, message: "Registration Successfully", user: { id: user._id, name: user.name, email: user.email, profilePic: user.profilePic } });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }

}

// Login user

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ success: false, message: "Email & password required" });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }

        const token = generateToken(user._id);
        // send cookie
        res.cookie('token', token, cookieOptions).status(200).json({ success: true, message: "Login successful", user: { id: user._id, name: user.name, email: user.email, profilePic: user.profilePic } })

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
}

// Get Profile

const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        res.status(200).json({ success: true, user: { id: user._id, name: user.name, email: user.email, profilePic: user.profilePic } });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
}

const updateProfile = async (req, res) => {
    try {
        const { name, email, profilePic } = req.body;
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        // check existing email
        if (email) {

            const existingEmail = await User.findOne({ email });

            if (
                existingEmail &&
                existingEmail._id.toString() !== req.user.id
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Email already in use"
                });
            }
        }

        user.name = name || user.name;
        user.email = email || user.email;
        user.profilePic = profilePic || user.profilePic;

        await user.save();

        res.status(200).json({
            success: true, message: "Profile updated successfully", user: {
                id: user._id,
                name: user.name,
                email: user.email,
                profilePic: user.profilePic
            }
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
}

// Logout user
const logoutUser = async (req, res) => {
    try {
        await res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict'
        }).status(200).json({ success: true, message: "Logged out successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
}




module.exports = { registerUser, loginUser, getProfile, updateProfile, logoutUser };