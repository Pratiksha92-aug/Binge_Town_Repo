
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../api";

function Booking() {
  const location = useLocation();
  const navigate = useNavigate();

  const details = location.state || {};

  const [cake, setCake] = useState("No Cake");
  const [gift, setGift] = useState("No Gift");
  const [decoration, setDecoration] = useState("Standard");
  const [packageName, setPackageName] = useState("Basic");
  const [eventTime, setEventTime] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [notes, setNotes] = useState("");

  const [review, setReview] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  const packagePrices = {
    Basic: 2999,
    Premium: 5999,
    Luxury: 9999
  };

  const cakePrices = {
    "No Cake": 0,
    Chocolate: 800,
    Vanilla: 700,
    "Red Velvet": 1100
  };

  const giftPrices = {
    "No Gift": 0,
    Flowers: 500,
    "Gift Hamper": 1200,
    "Personalized Gift": 1800
  };

  const decorationPrices = {
    Standard: 1500,
    Premium: 3500,
    Luxury: 6000
  };

  const total =
    packagePrices[packageName] +
    cakePrices[cake] +
    giftPrices[gift] +
    decorationPrices[decoration];

  const handleBooking = async () => {
    setError("");

    if (!details.occasion || !details.date || !details.location) {
      setError("Occasion details are missing. Please enter them again.");
      return;
    }

    if (!eventTime || !contactPhone.trim()) {
      setError("Please enter event time and contact phone number.");
      return;
    }

    if (!/^[0-9]{10}$/.test(contactPhone.trim())) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    const occasionMapping = {
      Birthday: "Birthday Party",
      Anniversary: "Anniversary",
      "Marriage Proposal": "Marriage Proposal",
      Other: "Custom Celebration"
    };

    const bookingData = {
      occasionType: occasionMapping[details.occasion] || details.occasion,
      eventDate: details.date,
      eventTime,
      packageName,
      cake,
      gift,
      decoration,
      venue: details.location,
      contactPhone: contactPhone.trim(),
      notes,
    };

    try {
      setLoading(true);

      const response = await API.post("/bookings", bookingData);

      setConfirmation(response.data.booking);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Booking failed. Please login again and try."
      );
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #ffe0ec, #e6ddff)",
      padding: "40px 20px",
      fontFamily: "Segoe UI, sans-serif"
    },
    card: {
      maxWidth: "750px",
      margin: "auto",
      background: "white",
      padding: "35px",
      borderRadius: "22px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
    },
    heading: {
      textAlign: "center",
      color: "#d94f91",
      fontSize: "32px"
    },
    label: {
      display: "block",
      fontWeight: "bold",
      marginTop: "22px",
      marginBottom: "10px",
      color: "#59435f"
    },
    select: {
      width: "100%",
      padding: "13px",
      borderRadius: "10px",
      border: "1px solid #ddd",
      fontSize: "15px"
    },
    input: {
      width: "100%",
      padding: "13px",
      borderRadius: "10px",
      border: "1px solid #ddd",
      fontSize: "15px",
      boxSizing: "border-box"
    },
    button: {
      width: "100%",
      padding: "15px",
      marginTop: "25px",
      border: "none",
      borderRadius: "12px",
      background: "#e85d9e",
      color: "white",
      fontSize: "17px",
      fontWeight: "bold",
      cursor: "pointer"
    }
  };

  if (confirmation) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <h1 style={styles.heading}>🎉 Booking Successful!</h1>

          <p style={{ textAlign: "center" }}>
            Thank you for choosing Binge Town.
            Your booking has been saved successfully.
          </p>

          <div style={{ background: "#fff0f6", padding: "20px", borderRadius: "12px" }}>
            <h2>Booking Confirmation</h2>
            <p><b>Booking ID:</b> {confirmation._id}</p>
            <p><b>Occasion:</b> {confirmation.occasionType}</p>
            <p><b>Total Amount:</b> ₹{confirmation.totalPrice?.toLocaleString("en-IN")}</p>
            <p><b>Status:</b> {confirmation.status}</p>
          </div>

          <button style={styles.button} onClick={() => navigate("/")}>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>🎉 Customize Your Celebration!</h1>

        <p style={{ textAlign: "center", color: "#777" }}>
          Make your special day extra memorable with Binge Town.
        </p>

        <div style={{ background: "#fff0f6", padding: "18px", borderRadius: "12px", marginTop: "25px" }}>
          <h3>Your Occasion Details</h3>
          <p><b>Occasion:</b> {details.occasion || "Not provided"}</p>
          <p><b>Date:</b> {details.date || "Not provided"}</p>
          <p><b>Location:</b> {details.location || "Not provided"}</p>
          <p><b>Guests:</b> {details.guests || "Not provided"}</p>
        </div>

        <h2 style={{ color: "#9271d5", marginTop: "30px" }}>📦 Choose Your Package</h2>

        <label style={styles.label}>Package</label>
        <select style={styles.select} value={packageName} onChange={e => { setPackageName(e.target.value); setReview(false); }}>
          <option value="Basic">Basic - ₹2,999</option>
          <option value="Premium">Premium - ₹5,999</option>
          <option value="Luxury">Luxury - ₹9,999</option>
        </select>

        <h2 style={{ color: "#9271d5", marginTop: "30px" }}>🎂 Select Your Cake</h2>

        <label style={styles.label}>Cake Flavour</label>
        <select style={styles.select} value={cake} onChange={e => { setCake(e.target.value); setReview(false); }}>
          <option value="No Cake">No Cake</option>
          <option value="Chocolate">Chocolate - ₹800</option>
          <option value="Vanilla">Vanilla - ₹700</option>
          <option value="Red Velvet">Red Velvet - ₹1,100</option>
        </select>

        <h2 style={{ color: "#9271d5", marginTop: "30px" }}>🎁 Choose Your Gift</h2>

        <label style={styles.label}>Gift Selection</label>
        <select style={styles.select} value={gift} onChange={e => { setGift(e.target.value); setReview(false); }}>
          <option value="No Gift">No Gift</option>
          <option value="Flowers">Flowers - ₹500</option>
          <option value="Gift Hamper">Gift Hamper - ₹1,200</option>
          <option value="Personalized Gift">Personalized Gift - ₹1,800</option>
        </select>

        <h2 style={{ color: "#9271d5", marginTop: "30px" }}>🎈 Decoration</h2>

        <label style={styles.label}>Choose Decoration</label>
        <select style={styles.select} value={decoration} onChange={e => { setDecoration(e.target.value); setReview(false); }}>
          <option value="Standard">Standard - ₹1,500</option>
          <option value="Premium">Premium - ₹3,500</option>
          <option value="Luxury">Luxury - ₹6,000</option>
        </select>

        <h2 style={{ color: "#9271d5", marginTop: "30px" }}>📅 Event Information</h2>

        <label style={styles.label}>Event Time</label>
        <input type="time" style={styles.input} value={eventTime} onChange={e => setEventTime(e.target.value)} />

        <label style={styles.label}>Contact Phone Number</label>
        <input type="tel" maxLength="10" style={styles.input} placeholder="Enter 10-digit phone number" value={contactPhone} onChange={e => setContactPhone(e.target.value.replace(/\D/g, ""))} />

        <label style={styles.label}>Additional Notes (Optional)</label>
        <textarea style={{ ...styles.input, minHeight: "90px" }} placeholder="Any special requests?" value={notes} onChange={e => setNotes(e.target.value)} />

        <div style={{ background: "#fff0f6", padding: "20px", marginTop: "30px", borderRadius: "12px" }}>
          <h2 style={{ color: "#d94f91" }}>💰 Estimated Total</h2>
          <h1 style={{ color: "#7956a6" }}>₹{total.toLocaleString("en-IN")}</h1>
          <p style={{ color: "#777", fontSize: "13px" }}>
            Package and add-on prices are indicative.
          </p>
        </div>

        {error && (
          <p style={{ color: "red", background: "#fff0f0", padding: "12px", borderRadius: "8px" }}>
            {error}
          </p>
        )}

        <button style={styles.button} onClick={() => setReview(true)}>
          Review My Selection ❤️
        </button>

        {review && (
          <div style={{ background: "#f4efff", padding: "20px", borderRadius: "12px", marginTop: "20px" }}>
            <h2>🎊 Your Selection Summary</h2>
            <p>Package: {packageName}</p>
            <p>Cake: {cake}</p>
            <p>Gift: {gift}</p>
            <p>Decoration: {decoration}</p>
            <p>Event Time: {eventTime || "Not entered"}</p>
            <p>Contact: {contactPhone || "Not entered"}</p>
            <h3>Estimated Total: ₹{total.toLocaleString("en-IN")}</h3>

            <button style={styles.button} onClick={handleBooking} disabled={loading}>
              {loading ? "Submitting Booking..." : "Confirm Booking ❤️"}
            </button>
          </div>
        )}

        <button style={{ ...styles.button, background: "#9271d5" }} onClick={() => navigate("/book-occasion", { state: details })}>
          Back to Occasion Details
        </button>

        <button style={{ ...styles.button, background: "#777" }} onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default Booking;
