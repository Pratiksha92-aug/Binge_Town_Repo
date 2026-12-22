
const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");

// User Registration API
router.post("/register", async (req, res) => {
    try {
        const { fullName, email, password, dateOfBirth, gender } = req.body;

        if (!fullName || !email || !password) {
            return res.status(400).json({
                message: "Please provide name, email and password"
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            fullName,
            email,
            password: hashedPassword,
            dateOfBirth,
            gender
        });

        await newUser.save();

        res.status(201).json({
            message: "Registration successful!",
            userId: newUser._id
        });

    } catch (error) {
        res.status(500).json({
            message: "Registration failed",
            error: error.message
        });
    }
});

module.exports = router;
