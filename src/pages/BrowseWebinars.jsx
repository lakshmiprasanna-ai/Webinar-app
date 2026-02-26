import { useEffect, useState } from "react";
import UserLayout from "../layouts/UserLayout";
import { getWebinars, getRegistrations, saveRegistrations } from "../data/storage";

function BrowseWebinars() {
  const [webinars, setWebinars] = useState([]);
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  useEffect(() => {
    setWebinars(getWebinars());
  }, []);

  const handleRegister = (webinar) => {
    let registrations = getRegistrations();

    const alreadyRegistered = registrations.find(
      (r) => r.userId === user.id && r.webinarId === webinar.id
    );

    if (alreadyRegistered) {
      alert("Already Registered!");
      return;
    }

    registrations.push({
      userId: user.id,
      webinarId: webinar.id
    });

    saveRegistrations(registrations);
    alert("Registered Successfully!");
  };

  return (
    <UserLayout>

      {/* Search Section */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search webinars..."
          className="search-bar"
        />
        <select className="category-select">
          <option>All Categories</option>
          <option>Marketing</option>
          <option>Data Science</option>
        </select>
      </div>

      {/* Live Section */}
      <div className="section-title">
        <div className="live-dot"></div>
        Live Now
      </div>

      <div className="webinar-grid">
        {webinars.map((webinar) => (
          <div key={webinar.id} className="webinar-card">

            <img
              src={webinar.image}
              alt={webinar.title}
              className="webinar-image"
            />

            <div className="webinar-content">

              <div className="category-tag">
                {webinar.category}
              </div>

              <div className="webinar-title">
                {webinar.title}
              </div>

              <div className="webinar-meta">
                {webinar.date} | {webinar.time}
              </div>

              <button
                className="register-btn"
                onClick={() => handleRegister(webinar)}
              >
                Register
              </button>

            </div>
          </div>
        ))}
      </div>

    </UserLayout>
  );
}

export default BrowseWebinars;