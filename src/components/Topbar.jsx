import { useNavigate } from "react-router-dom";

function Topbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
  localStorage.removeItem("loggedInUser");
  navigate("/login");
};

  return (
    <div className="topbar">
      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Topbar;