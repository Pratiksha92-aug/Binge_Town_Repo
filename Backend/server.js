
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Binge Town Backend!");
});

// Authentication routes
app.use("/api/auth", require("./routes/authRoutes"));

// Booking routes
const bookingRoutes = require("./routes/bookingroutes");
app.use("/api/bookings", bookingRoutes);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        app.listen(5000, () => {
            console.log("Binge Town server running on port 5000");
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Failed:", error.message);
    });
