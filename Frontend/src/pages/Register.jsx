
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    dob: "",
    gender: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Registration failed");
        return;
      }

      alert("Registration successful! Please login.");
      navigate("/login");

    } catch (error) {
      console.error("Registration error:", error);
      alert("Unable to connect to the server. Please try again.");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <h1 style={styles.heading}>🎈 Binge Town</h1>

        <h2 style={styles.subheading}>Create Your Account</h2>

        <p style={styles.description}>
          Join us and make every celebration memorable!
        </p>

        <form onSubmit={handleSubmit}>

          <label style={styles.label}>Username</label>
          <input
            style={styles.input}
            type="text"
            name="username"
            placeholder="Enter username"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <label style={styles.label}>Email Address</label>
          <input
            style={styles.input}
            type="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label style={styles.label}>Password</label>
          <input
            style={styles.input}
            type="password"
            name="password"
            placeholder="Create password"
            value={formData.password}
            onChange={handleChange}
            minLength="6"
            required
          />

          <label style={styles.label}>Date of Birth</label>
          <input
            style={styles.input}
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
            required
          />

          <label style={styles.label}>Gender</label>
          <select
            style={styles.input}
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>

          <button type="submit" style={styles.button}>
            Create Account ❤️
          </button>

        </form>

        <p style={styles.footer}>
          Already have an account?{" "}
          <Link to="/login" style={styles.link}>
            Login Here
          </Link>
        </p>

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
    padding: "25px",
    fontFamily: "Segoe UI, sans-serif"
  },
  card: {
    width: "100%",
    maxWidth: "450px",
    background: "white",
    padding: "35px",
    borderRadius: "22px",
    boxShadow: "0 10px 35px rgba(0,0,0,0.12)"
  },
  heading: {
    textAlign: "center",
    color: "#e85d9e",
    fontSize: "32px"
  },
  subheading: {
    textAlign: "center",
    color: "#7956a6"
  },
  description: {
    textAlign: "center",
    color: "#777",
    marginBottom: "25px"
  },
  label: {
    display: "block",
    marginTop: "15px",
    marginBottom: "7px",
    fontWeight: "600",
    color: "#59435f"
  },
  input: {
    width: "100%",
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "9px",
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
    textAlign: "center",
    marginTop: "25px",
    color: "#777"
  },
  link: {
    color: "#d94f91",
    fontWeight: "bold",
    textDecoration: "none"
  }
};

export default Register;
