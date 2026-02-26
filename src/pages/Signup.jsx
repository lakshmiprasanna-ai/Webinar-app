import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Signup() {
  const [role, setRole] = useState("user");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    localStorage.setItem("registered", "true");
    navigate("/");
  };

  return (
    <div className="login-wrapper">
      <div className="login-container">

        <div className="logo-box">🎓</div>

        <h1 className="login-title">
          {role === "admin" ? "Admin Signup" : "User Signup"}
        </h1>

        <p className="login-subtitle">
          Choose your role and create account
        </p>

        <form className="login-card" onSubmit={handleSignup}>

          {/* 🔥 SIDE-BY-SIDE ROLE SELECTOR */}
          <div className="role-selector">
            <div
              className={`role-card ${role === "user" ? "active-role" : ""}`}
              onClick={() => setRole("user")}
            >
              👤
              <span>User</span>
            </div>

            <div
              className={`role-card ${role === "admin" ? "active-role" : ""}`}
              onClick={() => setRole("admin")}
            >
              🛠
              <span>Admin</span>
            </div>
          </div>

          <label>Full Name</label>
          <div className="input-group">
            <input type="text" required />
          </div>

          <label>Email Address</label>
          <div className="input-group">
            <input type="email" required />
          </div>

          <label>Password</label>
          <div className="input-group">
            <input type="password" required />
          </div>

          <button type="submit" className="login-btn">
            Sign Up as {role === "admin" ? "Admin" : "User"}
          </button>
          

<div className="divider">
  <span>Already have an account?</span>
</div>

<p
  className="create-link"
  onClick={() => navigate("/")}
>
  Sign In
</p>

        </form>
      </div>
    </div>
  );
}

export default Signup;