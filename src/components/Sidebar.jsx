import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>LearnHub</h2>
      <p>Webinar Platform</p>

      <nav>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/browse">Browse Webinars</Link>
        <Link to="/my-webinars">My Webinars</Link>
        <Link to="/resources">Resources</Link>

        <hr />

        <Link to="/admin">Admin Dashboard</Link>
        <Link to="/admin/webinars">Manage Webinars</Link>
        <Link to="/admin/registrations">Registrations</Link>
        <Link to="/admin/resources">Manage Resources</Link>
      </nav>
    </div>
  );
}

export default Sidebar;