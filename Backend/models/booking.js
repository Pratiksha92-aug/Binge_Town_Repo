
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    occasionType: {
      type: String,
      enum: [
        "Birthday Party",
        "Anniversary",
        "Marriage Proposal",
        "Custom Celebration",
      ],
      required: true,
    },

    eventDate: {
      type: Date,
      required: true,
    },

    eventTime: {
      type: String,
      required: true,
    },

    packageName: {
      type: String,
      required: true,
    },

    cake: {
      type: String,
      default: "No Cake",
    },

    gift: {
      type: String,
      default: "No Gift",
    },

    decoration: {
      type: String,
      required: true,
    },

    venue: {
      type: String,
      required: true,
    },

    contactPhone: {
      type: String,
      required: true,
    },

    notes: {
      type: String,
      default: "",
    },

    totalPrice: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Cancelled"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Booking", bookingSchema);
