import { Link, useNavigate } from "react-router-dom";

function UserNavbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  return (
    <div style={styles.navbar}>
      <div style={styles.logo}>🎥 EduWebinar</div>

      <div style={styles.links}>
        <Link to="/dashboard">Home</Link>
        <Link to="/browse">Browse Webinars</Link>
        <Link to="/my-webinars">My Dashboard</Link>
      </div>

      <div style={styles.right}>
        <div>{user?.name}</div>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 60px",
    borderBottom: "1px solid #eee",
    background: "#fff"
  },
  logo: { fontWeight: "600" },
  links: { display: "flex", gap: "20px" },
  right: { display: "flex", gap: "15px", alignItems: "center" }
};

export default UserNavbar;