import { Link, useNavigate } from "react-router-dom";

function AdminLayout({ children }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/");
  };

  return (
    <div className="admin-container">

      <div className="admin-sidebar">
        <h2 className="admin-logo">LearnHub</h2>
        <p className="admin-subtitle">Webinar Platform</p>

        <Link to="/admin">Dashboard</Link>
        <Link to="/admin/webinars">Manage Webinars</Link>
        <Link to="/admin/registrations">Registrations</Link>

        <button className="admin-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="admin-main">
        {children}
      </div>

    </div>
  );
}

export default AdminLayout;