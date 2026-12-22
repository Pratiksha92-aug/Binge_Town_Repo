
const express = require("express");
const router = express.Router();

const {
  createBooking,
  getMyBookings,
} = require("../controllers/bookingController");

const authMiddleware = require("../middleware/authMiddleware");

// Create a new booking
router.post("/", authMiddleware, createBooking);

// Get logged-in user's bookings
router.get("/my-bookings", authMiddleware, getMyBookings);

module.exports = router;
