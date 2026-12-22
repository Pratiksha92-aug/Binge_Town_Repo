
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../bookoccasion.css";

function BookOccasion() {
  const location = useLocation();
  const navigate = useNavigate();

  const [occasion, setOccasion] = useState(
    location.state?.occasion || ""
  );

  const [date, setDate] = useState("");
  const [locationName, setLocationName] = useState("");
  const [guests, setGuests] = useState("10-20");

  const handleSubmit = (e) => {
    e.preventDefault();

    const bookingDetails = {
      occasion,
      date,
      location: locationName,
      guests
    };

    console.log("Booking Details:", bookingDetails);

    alert("Your occasion details have been submitted!");

    // Continue to the next booking step
    navigate("/booking", {
      state: bookingDetails
    });
  };

  return (
    <div className="booking-container">
      <div className="booking-card">

        <h1>🎉 Plan Your Special Day!</h1>

        <p>
          Let's make your celebration memorable with Binge Town.
        </p>

        <form onSubmit={handleSubmit}>

          <label>Select Your Occasion</label>

          <select
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            required
          >
            <option value="">Choose Occasion</option>
            <option value="Birthday">Birthday Party</option>
            <option value="Anniversary">Anniversary</option>
            <option value="Marriage Proposal">Marriage Proposal</option>
            <option value="Other">Other Celebration</option>
          </select>

          <label>Occasion Date</label>

          <input
            type="date"
            value={date}
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <label>Celebration Location</label>

          <input
            type="text"
            placeholder="Enter your celebration location"
            value={locationName}
            onChange={(e) => setLocationName(e.target.value)}
            required
          />

          <label>Number of Guests</label>

          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          >
            <option value="1-10">1-10 Guests</option>
            <option value="10-20">10-20 Guests</option>
            <option value="20-50">20-50 Guests</option>
            <option value="50-100">50-100 Guests</option>
            <option value="100+">100+ Guests</option>
          </select>

          <button type="submit">
            Continue Booking ❤️
          </button>

          <button
            type="button"
            className="back-btn"
            onClick={() => navigate("/")}
          >
            Back to Home
          </button>

        </form>
      </div>
    </div>
  );
}

export default BookOccasion;
