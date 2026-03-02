import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

export default function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

const handleRegister = async (e) => {
  e.preventDefault();

  console.log("FORM DATA:", form);

  if (form.password !== form.confirmPassword) {
    setError("Passwords do not match");
    return;
  }

  try {
    const res = await API.post("/auth/register", form);

   

    navigate("/login");

  } catch (error) {
    setError(error.response?.data || "Registration failed");
  }
};
  return (
    <div style={styles.container}>

      <div style={styles.overlay}></div>

      <div style={styles.content}>

        <h1 style={styles.brand}>SMARTSHOP</h1>
        <p style={styles.tagline}>A Modern Digital Commerce Platform</p>
        <p style={styles.founder}>Founded by <span>Anas Laghrib</span></p>

        <form onSubmit={handleRegister} style={styles.form}>
<input
  name="firstName"
  value={form.firstName}
  onChange={handleChange}
  placeholder="First Name"
  style={styles.input}
  required
/>

<input
  name="lastName"
  value={form.lastName}
  onChange={handleChange}
  placeholder="Last Name"
  style={styles.input}
  required
/>
<input
  name="email"
  type="email"
  placeholder="Email"
  value={form.email}
  onChange={handleChange}
  style={styles.input}
  required
/>      <input
  name="password"
  type="password"
  placeholder="Password"
  value={form.password}
  onChange={handleChange}
  style={styles.input}
  required
/>

<input
  name="confirmPassword"
  type="password"
  placeholder="Confirm Password"
  value={form.confirmPassword}
  onChange={handleChange}
  style={styles.input}
  required
/>
          <button type="submit" style={styles.button}>
            CREATE ACCOUNT
          </button>

        </form>

        {error && <p style={styles.error}>{error}</p>}

        <p style={styles.signin}>
          Already registered? <Link to="/login" style={styles.link}>Sign in</Link>
        </p>

      </div>
    </div>
  );
}

const styles = {

  container: {
    height: "100vh",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    fontFamily: "Helvetica, Arial, sans-serif"
  },

  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.75)"
  },

  content: {
    position: "relative",
    zIndex: 2,
    width: "420px",
    textAlign: "center",
    color: "#ffffff"
  },

  brand: {
    fontSize: "36px",
    letterSpacing: "8px",
    marginBottom: "10px"
  },

  tagline: {
    fontSize: "14px",
    letterSpacing: "3px",
    opacity: 0.7
  },

  founder: {
    marginBottom: "30px",
    fontSize: "13px",
    letterSpacing: "4px",
    color: "#00e6ff"
  },

  form: {
    display: "flex",
    flexDirection: "column"
  },

  input: {
    padding: "14px",
    marginBottom: "15px",
    background: "transparent",
    border: "1px solid rgba(255,255,255,0.5)",
    color: "#fff",
    outline: "none"
  },

  button: {
    padding: "14px",
    background: "#ffffff",
    color: "#000",
    fontWeight: "bold",
    border: "none",
    cursor: "pointer",
    letterSpacing: "2px"
  },

  error: {
    color: "#ff4d4d",
    marginTop: "10px"
  },

  signin: {
    marginTop: "20px",
    fontSize: "13px"
  },

  link: {
    color: "#00e6ff",
    textDecoration: "none"
  }
};