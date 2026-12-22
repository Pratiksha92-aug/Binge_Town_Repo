
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">

      <nav className="navbar">
        <h1>🎉 Binge Town</h1>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign Up</Link>
        </div>
      </nav>

      <section className="hero">
        <h1>Let's Make Every Occasion Special! 🎂</h1>

        <p>
          Plan unforgettable celebrations with Binge Town.
          From birthdays to anniversaries and romantic proposals,
          we make every moment memorable.
        </p>

        <div className="hero-buttons">
          <Link to="/signup" className="primary-btn">
            Get Started
          </Link>

          <Link to="/login" className="secondary-btn">
            Login
          </Link>
        </div>
      </section>

      <section className="occasion-section">
        <h2>Choose Your Occasion</h2>

        <div className="occasion-cards">
          <div className="occasion-card">
            <h3>🎂 Birthday Party</h3>
            <p>Celebrate your special day!</p>
          </div>

          <div className="occasion-card">
            <h3>💑 Anniversary</h3>
            <p>Make your love story memorable.</p>
          </div>

          <div className="occasion-card">
            <h3>💍 Marriage Proposal</h3>
            <p>Create a magical moment.</p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
