import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("user");
  const [successMessage, setSuccessMessage] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const registered = localStorage.getItem("registered");

    if (registered) {
      setSuccessMessage(true);
      localStorage.removeItem("registered");

      setTimeout(() => {
        setSuccessMessage(false);
      }, 15000);
    }
  }, []);

  const handleLogin = (e) => {
  e.preventDefault();

  const user = {
    id: Date.now(),
    name: "Sruthi",
    role: role
  };

  localStorage.setItem("loggedInUser", JSON.stringify(user));

  if (role === "admin") {
    navigate("/admin");
  } else {
    navigate("/dashboard");
  }
};

  return (
    <div className="login-wrapper">
      <div className="login-container">

        <div className="logo-box">🎓</div>

        <h1 className="login-title">Login</h1>
        <p className="login-subtitle">
          Choose your role and sign in
        </p>

        <form className="login-card" onSubmit={handleLogin}>

          {successMessage && (
            <div className="success-box">
              Registration Successful! Please login.
            </div>
          )}

          {/* 🔥 Role Selection */}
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

          <label>Email Address</label>
          <div className="input-group">
            <span className="input-icon">✉</span>
            <input type="email" required />
          </div>

          <label>Password</label>
          <div className="input-group">
            <span className="input-icon">🔒</span>
            <input
              type={showPassword ? "text" : "password"}
              required
            />
            <span
              className="eye-icon"
              onClick={() => setShowPassword(!showPassword)}
            >
              👁
            </span>
          </div>

          <button type="submit" className="login-btn">
            Sign In as {role === "admin" ? "Admin" : "User"}
          </button>

          <div className="divider">
            <span>Don't have an account?</span>
          </div>

          <Link to="/signup" className="create-link">
            <center>Create an account</center>
          </Link>

        </form>
      </div>
    </div>
  );
}

export default Login;
