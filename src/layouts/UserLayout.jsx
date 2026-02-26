import { Link, useNavigate } from "react-router-dom";

function UserLayout({ children }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/");
  };

  return (
    <div>

      {/* ===== NAVBAR ===== */}
      <div className="navbar">

        <div className="logo">
          <span className="logo-icon">🎥</span>
          EduWebinar
        </div>

        <div className="nav-links">
          <Link to="/dashboard">Home</Link>
          <Link to="/browse">Browse Webinars</Link>
          <Link to="/my-webinars">My Webinars</Link>
        </div>

        <div className="nav-right">
          <span className="user-name">
            {user ? user.name : ""}
          </span>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

      </div>

      {/* ===== PAGE CONTENT ===== */}
      <div className="page-content">
        {children}
      </div>

    </div>
  );
}

export default UserLayout;