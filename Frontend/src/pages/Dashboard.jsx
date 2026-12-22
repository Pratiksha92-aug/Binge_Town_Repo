
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api.js";
import "../Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch logged-in user's profile
  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        // Correct backend API endpoint
        const response = await API.get("/auth/profile");

        setUser(response.data.user);

      } catch (err) {
        console.error("Profile error:", err);

        localStorage.removeItem("token");
        localStorage.removeItem("username");

        setError(
          err.response?.data?.message ||
          "Session expired. Please login again."
        );

        navigate("/login", { replace: true });

      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  // Logout functionality
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");

    alert("You have been logged out successfully!");

    navigate("/login", { replace: true });
  };

  // Loading screen
  if (loading) {
    return (
      <div className="dashboard-container">
        <h2>Loading your dashboard... 🎉</h2>
      </div>
    );
  }

  // Error screen
  if (!user) {
    return (
      <div className="dashboard-container">
        <p>{error || "Unable to load profile."}</p>
        <Link to="/login">Go to Login</Link>
      </div>
    );
  }

  return (
    <div className="dashboard-container">

      {/* Navigation Bar */}
      <nav className="dashboard-nav">
        <h2>Binge Town 🎉</h2>

        <div>
          <Link to="/">Home</Link>

          <button onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="dashboard-content">

        <h1>Hello, {user.username}! 👋</h1>

        <p>
          Welcome to Binge Town.
          Let's make your celebrations unforgettable!
        </p>

        <div className="dashboard-grid">

          {/* Profile Section */}
          <div className="dashboard-card">
            <h2>My Profile 👤</h2>

            <p>
              <strong>Name:</strong> {user.username}
            </p>

            <p>
              <strong>Email:</strong> {user.email}
            </p>

            <p>
              <strong>Date of Birth:</strong>{" "}
              {user.dob
                ? new Date(user.dob).toLocaleDateString()
                : "Not provided"}
            </p>

            <p>
              <strong>Gender:</strong>{" "}
              {user.gender || "Not provided"}
            </p>
          </div>

          {/* Occasions Section */}
          <div className="dashboard-card">
            <h2>My Occasions 🎂</h2>

            <p>
              Plan your special celebrations with us.
            </p>

            <Link to="/book-occasion">
              Book an Occasion
            </Link>
          </div>

          {/* Bookings Section */}
          <div className="dashboard-card">
            <h2>My Bookings 🎁</h2>

            <p>
              Your booking history will appear here.
            </p>

            <Link to="/bookings">
              View My Bookings
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Dashboard    ;
