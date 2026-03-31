import axios from "axios";
import React, { useState } from "react";
import "./Auth.css";

function LogIn() {
  let [email, Setemail] = useState("");
  let [password, Setpassword] = useState("");

  async function hanleSubmit(e) {
    e.preventDefault();

    let res = await axios.post("http://localhost:3001/login", {
      email,
      password,
    });

    if (res.data.userFound === false) return alert(res.data.msg);
    if (res.data.passMatch === false) return alert(res.data.msg);

    localStorage.setItem("token", res.data.jwToken);
    alert("Login Successful 🎉");
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Login</h1>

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
            Go to{" "}
            <a className="auth-link" href="/profile">
              Profile
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default LogIn;
