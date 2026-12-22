
const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    getUserProfile
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

// Signup API
router.post("/register", registerUser);

// Login API
router.post("/login", loginUser);

// Profile API
router.get("/profile", authMiddleware, getUserProfile);

module.exports = router;
