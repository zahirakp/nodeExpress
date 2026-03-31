import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Auth.css";

function Profile() {
  let navTo = useNavigate();
  let token = localStorage.getItem("token");
  let [user, Setuser] = useState("");

  useEffect(() => {
    if (!token) {
      navTo("/login");
    }

    axios
      .get("http://localhost:3001/profile", { headers: { token } })
      .then((res) => Setuser(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Profile Page</h1>
        <h2 className="profile-text">Welcome {user}</h2>
      </div>
    </div>
  );
}

export default Profile;
