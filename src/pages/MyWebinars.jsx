import { useEffect, useState } from "react";
import UserLayout from "../layouts/UserLayout";
import { getRegistrations, getWebinars } from "../data/storage";

function MyWebinars() {
  const [myWebinars, setMyWebinars] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!user) return;

    const registrations = getRegistrations();
    const webinars = getWebinars();

    const registeredWebinars = registrations
      .filter((r) => r.userId === user.id)
      .map((r) =>
        webinars.find((w) => w.id === r.webinarId)
      )
      .filter(Boolean);

    setMyWebinars(registeredWebinars);
  }, []);

  const openVideo = (link) => {
    if (!link) {
      alert("No video link available.");
      return;
    }
    window.open(link, "_blank");
  };

  return (
    <UserLayout><br></br>
      <center><h1>My Webinars</h1></center>
      <br></br>
      {myWebinars.length === 0 ? (
        <p>No registrations yet.</p>
      ) : (
        <div className="webinar-grid">
          {myWebinars.map((webinar) => (
            <div
              key={webinar.id}
              className="webinar-card"
              onClick={() => openVideo(webinar.youtubeLink)}
            >
              <img src={webinar.image} alt={webinar.title} />
              <div className="webinar-content">
                <h3>{webinar.title}</h3>
                <p>{webinar.date} | {webinar.time}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </UserLayout>
  );
}

export default MyWebinars;