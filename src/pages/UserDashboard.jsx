import UserLayout from "../layouts/UserLayout";
import { getRegistrations } from "../data/storage";

function UserDashboard() {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  const registrations = getRegistrations();
  const myRegs = registrations.filter(r => r.userId === user.id);

  return (
    <UserLayout>

      <div className="hero-section">
        <h1>Learn from Industry Experts</h1>
        <p>
          Join live webinars, workshops, and access recordings
          to enhance your skills.
        </p>
      </div>

      <div className="stats-container">
        <div className="stat-card">
          <h2>{myRegs.length}</h2>
          <p>Total Registered</p>
        </div>

        <div className="stat-card">
          <h2>0</h2>
          <p>Completed</p>
        </div>

        <div className="stat-card">
          <h2>{myRegs.length}</h2>
          <p>Upcoming</p>
        </div>
      </div>

    </UserLayout>
  );
}

export default UserDashboard;