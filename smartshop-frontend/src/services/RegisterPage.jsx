import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Register.css";

const Register = () => {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: ""
  });

  const handleRegister = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      await API.post("/auth/register", {
        username: form.username,
        password: form.password
      });

      navigate("/login");

    } catch (error) {
      alert("Username already exists");
    }
  };

  return (
    <div className="tesla-wrapper">

      <div className="tesla-card">

        <h1 className="tesla-logo">SMARTSHOP</h1>
        <p className="tesla-subtitle">Create your account</p>

        <form onSubmit={handleRegister}>

          <input
            type="text"
            placeholder="Username"
            required
            value={form.username}
            onChange={(e)=>setForm({...form, username:e.target.value})}
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={form.password}
            onChange={(e)=>setForm({...form, password:e.target.value})}
          />

          <input
            type="password"
            placeholder="Confirm Password"
            required
            value={form.confirmPassword}
            onChange={(e)=>setForm({...form, confirmPassword:e.target.value})}
          />

          <button type="submit">
            Create Account
          </button>

        </form>

        <p className="tesla-link">
          Already registered?
          <span onClick={()=>navigate("/login")}>
            Sign in
          </span>
        </p>

      </div>
    </div>
  );
};

export default Register;