import React, { useState } from "react";
import axios from "axios";
import "./Auth.css";

function Register() {
  let [email, Setemail] = useState("");
  let [password, Setpassword] = useState("");

  async function hanleSubmit(e) {
    e.preventDefault();

    let res = await axios.post("http://localhost:3001/register", {
      email,
      password,
    });

    alert(res.data);
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Register</h1>

        <form className="auth-form" onSubmit={hanleSubmit}>
          <input
            type="email"
            placeholder="Enter Email"
            className="auth-input"
            onChange={(e) => Setemail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            className="auth-input"
            onChange={(e) => Setpassword(e.target.value)}
          />

          <button className="auth-button">Submit</button>

          <p className="auth-link-text">
            Already have an account?{" "}
            <a className="auth-link" href="/login">
              Login
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;
