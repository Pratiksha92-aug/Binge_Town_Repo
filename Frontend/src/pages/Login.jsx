
import React, { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import API from "../api";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await API.post("/auth/login", {
        email,
        password
      });

      const { token, username } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("username", username);

      alert("Welcome to Binge Town, " + username + "!");

      navigate("/dashboard");

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Login failed. Please check your email and password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <h1 style={styles.logo}>🎈 Binge Town</h1>

        <h2 style={styles.heading}>Welcome Back!</h2>

        <p style={styles.subtitle}>
          Login to plan your unforgettable celebrations.
        </p>

        {location.state?.registered && (
          <p style={styles.success}>
            Registration successful! Please login.
          </p>
        )}

        {error && (
          <p style={styles.error}>{error}</p>
        )}

        <form onSubmit={handleLogin}>

          <label style={styles.label}>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />

          <label style={styles.label}>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />

          <button
            type="submit"
            disabled={loading}
            style={styles.button}
          >
            {loading ? "Logging In..." : "Login ❤️"}
          </button>

        </form>

        <p style={styles.footer}>
          Don't have an account?{" "}
          <Link to="/signup" style={styles.link}>
            Sign Up
          </Link>
        </p>

        <Link to="/" style={styles.homeLink}>
          ← Back to Home
        </Link>

      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #ffe0ec, #e6ddff, #fff0d9)",
    padding: "20px",
    fontFamily: "Segoe UI, sans-serif"
  },

  card: {
    background: "white",
    width: "100%",
    maxWidth: "420px",
    padding: "40px",
    borderRadius: "22px",
    boxShadow: "0 10px 35px rgba(0,0,0,0.12)",
    textAlign: "center"
  },

  logo: {
    color: "#e85d9e",
    fontSize: "30px"
  },

  heading: {
    color: "#76517d",
    marginTop: "25px"
  },

  subtitle: {
    color: "#888",
    marginBottom: "25px"
  },

  label: {
    display: "block",
    textAlign: "left",
    marginBottom: "8px",
    marginTop: "18px",
    fontWeight: "600",
    color: "#59435f"
  },

  input: {
    width: "100%",
    padding: "13px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    boxSizing: "border-box",
    fontSize: "15px"
  },

  button: {
    width: "100%",
    padding: "14px",
    marginTop: "25px",
    border: "none",
    borderRadius: "10px",
    background: "#e85d9e",
    color: "white",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer"
  },

  footer: {
    marginTop: "25px",
    color: "#777"
  },

  link: {
    color: "#e85d9e",
    fontWeight: "bold",
    textDecoration: "none"
  },

  homeLink: {
    display: "block",
    marginTop: "20px",
    color: "#9271d5",
    textDecoration: "none"
  },

  error: {
    color: "#d93025",
    background: "#ffeaea",
    padding: "10px",
    borderRadius: "8px"
  },

  success: {
    color: "#228b55",
    background: "#e5f8ed",
    padding: "10px",
    borderRadius: "8px"
  }
};

export default Login;
