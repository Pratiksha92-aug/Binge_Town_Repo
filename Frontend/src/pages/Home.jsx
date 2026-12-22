
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  const occasions = [
    {
      emoji: "🎂",
      title: "Birthday Party",
      description: "Celebrate another year with unforgettable memories!",
      color: "#FFE0EA",
      type: "Birthday"
    },
    {
      emoji: "💑",
      title: "Anniversary",
      description: "Make your special love story even more beautiful.",
      color: "#E8DDFF",
      type: "Anniversary"
    },
    {
      emoji: "💍",
      title: "Marriage Proposal",
      description: "Create a magical moment to remember forever.",
      color: "#DDF5EC",
      type: "Marriage Proposal"
    },
    {
      emoji: "🎉",
      title: "Other Celebrations",
      description: "Let's make every special occasion extraordinary.",
      color: "#FFF0D5",
      type: "Other"
    }
  ];

  return (
    <div className="home-page">

      {/* Navigation */}
      <nav className="navbar">
        <div className="brand">
          🎈 Binge <span>Town</span>
        </div>

        <div className="nav-links">
          <button onClick={() => navigate("/")}>Home</button>
          <button onClick={() => navigate("/login")}>Login</button>
          <button
            className="signup-btn"
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="welcome-tag">
            ✨ Every Occasion Deserves Magic
          </span>

          <h1>
            Your Celebration,
            <br />
            <span>Our Passion!</span>
          </h1>

          <p>
            From birthdays to anniversaries and dreamy proposals,
            Binge Town makes every special moment unforgettable.
          </p>

          <button
            className="main-btn"
            onClick={() => navigate("/book-occasion")}
          >
            Book Your Occasion ❤️
          </button>
        </div>

        <div className="hero-image">
          <div className="hero-emoji">🎂🎈🎁</div>
          <h2>Let's Celebrate!</h2>
          <p>Creating memories that last forever.</p>
        </div>
      </section>

      {/* Occasion Section */}
      <section className="occasion-section">
        <h2>What's the Occasion? 🎊</h2>
        <p className="section-description">
          Choose your celebration and let us plan something special.
        </p>

        <div className="occasion-grid">
          {occasions.map((item, index) => (
            <div
              className="occasion-card"
              style={{ backgroundColor: item.color }}
              key={index}
            >
              <div className="occasion-emoji">{item.emoji}</div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <button
                onClick={() =>
                  navigate("/book-occasion", {
                    state: { occasion: item.type }
                  })
                }
              >
                Explore Now →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Add-on Services */}
      <section className="services-section">
        <h2>Make It Extra Special! 🎁</h2>

        <div className="services-grid">
          <div>🎂<h3>Delicious Cakes</h3></div>
          <div>🎁<h3>Special Gifts</h3></div>
          <div>🎀<h3>Beautiful Decorations</h3></div>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <h2>🎈 Binge Town</h2>
        <p>Making every celebration a beautiful memory!</p>
        <p>© 2026 Binge Town. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
