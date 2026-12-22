
const Booking = require("../models/booking");

// Available package prices
const packagePrices = {
  Basic: 2999,
  Premium: 5999,
  Luxury: 9999,
};

// Decoration prices
const decorationPrices = {
  Standard: 1500,
  Premium: 3500,
  Luxury: 6000,
};

// Cake prices
const cakePrices = {
  "No Cake": 0,
  Chocolate: 800,
  Vanilla: 700,
  "Red Velvet": 1100,
};

// Gift prices
const giftPrices = {
  "No Gift": 0,
  Flowers: 500,
  "Gift Hamper": 1200,
  "Personalized Gift": 1800,
};

// CREATE BOOKING
exports.createBooking = async (req, res) => {
  try {
    const {
      occasionType,
      eventDate,
      eventTime,
      packageName,
      cake,
      gift,
      decoration,
      venue,
      contactPhone,
      notes,
    } = req.body;

    if (
      !occasionType ||
      !eventDate ||
      !eventTime ||
      !packageName ||
      !decoration ||
      !venue ||
      !contactPhone
    ) {
      return res.status(400).json({
        message: "Please fill all required fields.",
      });
    }

    const validOccasions = [
      "Birthday Party",
      "Anniversary",
      "Marriage Proposal",
      "Custom Celebration",
    ];

    if (!validOccasions.includes(occasionType)) {
      return res.status(400).json({
        message: "Invalid occasion type.",
      });
    }

    if (
      !Object.hasOwn(packagePrices, packageName) ||
      !Object.hasOwn(decorationPrices, decoration) ||
      !Object.hasOwn(cakePrices, cake) ||
      !Object.hasOwn(giftPrices, gift)
    ) {
      return res.status(400).json({
        message: "Invalid package or add-on selection.",
      });
    }

    const parsedDate = new Date(eventDate);

    if (
      Number.isNaN(parsedDate.getTime()) ||
      parsedDate <= new Date()
    ) {
      return res.status(400).json({
        message: "Please select a future event date.",
      });
    }

    const totalPrice =
      packagePrices[packageName] +
      decorationPrices[decoration] +
      cakePrices[cake] +
      giftPrices[gift];

    const booking = await Booking.create({
      user: req.user.id,
      occasionType,
      eventDate: parsedDate,
      eventTime,
      packageName,
      cake,
      gift,
      decoration,
      venue,
      contactPhone,
      notes,
      totalPrice,
    });

    return res.status(201).json({
      message: "Booking created successfully!",
      booking,
    });

  } catch (error) {
    console.error("BOOKING ERROR:", error);

    return res.status(500).json({
      message: "Unable to create booking.",
    });
  }
};


// GET LOGGED-IN USER BOOKINGS
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Bookings fetched successfully!",
      bookings,
    });

  } catch (error) {
    console.error("FETCH BOOKINGS ERROR:", error);

    return res.status(500).json({
      message: "Unable to fetch bookings.",
    });
  }
};
