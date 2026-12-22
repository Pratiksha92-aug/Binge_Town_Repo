
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Booking() {
  const location = useLocation();
  const navigate = useNavigate();

  const details = location.state || {};

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #ffe0ec, #e6ddff)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "Arial",
      padding: "20px"
    }}>
      <div style={{
        background: "white",
        padding: "40px",
        borderRadius: "20px",
        maxWidth: "500px",
        width: "100%",
        textAlign: "center"
      }}>
        <h1 style={{ color: "#e85d9e" }}>
          🎉 Your Celebration!
        </h1>

        <p>Here are your occasion details:</p>

        <h3>Occasion: {details.occasion || "Not selected"}</h3>
        <h3>Date: {details.date || "Not selected"}</h3>
        <h3>Location: {details.location || "Not entered"}</h3>
        <h3>Guests: {details.guests || "Not selected"}</h3>

        <button
          onClick={() => navigate("/")}
          style={{
            background: "#e85d9e",
            color: "white",
            padding: "14px 25px",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer"
          }}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default Booking;
