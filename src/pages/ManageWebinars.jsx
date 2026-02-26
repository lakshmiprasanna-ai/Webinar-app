import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import { getWebinars, saveWebinars } from "../data/storage";

function ManageWebinars() {
  const [webinars, setWebinars] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [image, setImage] = useState("");
  const [youtubeLink, setYoutubeLink] = useState("");

  useEffect(() => {
    setWebinars(getWebinars());
  }, []);

  const handleCreate = () => {
    if (!title || !category || !date || !time) return;

    const existing = getWebinars();

    const newWebinar = {
      id: Date.now(),
      title,
      category,
      date,
      time,
      image: image || "https://via.placeholder.com/400x200",
      youtubeLink: youtubeLink || ""
    };

    const updated = [...existing, newWebinar];

    saveWebinars(updated);
    setWebinars(updated);

    // Reset form
    setTitle("");
    setCategory("");
    setDate("");
    setTime("");
    setImage("");
    setYoutubeLink("");
    setShowForm(false);
  };

  const handleDelete = (id) => {
    const updated = webinars.filter((w) => w.id !== id);
    saveWebinars(updated);
    setWebinars(updated);
  };

  return (
    <AdminLayout>
      <div className="manage-header">
        <h1>Manage Webinars</h1>
        <button
          className="create-btn"
          onClick={() => setShowForm(!showForm)}
        >
          + Create Webinar
        </button>
      </div>

      {showForm && (
        <div className="create-form">
          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />

          <input
            placeholder="Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />

          <input
            placeholder="YouTube Video Link"
            value={youtubeLink}
            onChange={(e) => setYoutubeLink(e.target.value)}
          />

          <button onClick={handleCreate}>Save</button>
        </div>
      )}

      <div className="admin-webinar-grid">
        {webinars.length === 0 ? (
          <p>No webinars created yet.</p>
        ) : (
          webinars.map((webinar) => (
            <div key={webinar.id} className="admin-webinar-card">
              <img src={webinar.image} alt={webinar.title} />
              <div className="admin-webinar-content">
                <h3>{webinar.title}</h3>
                <p>{webinar.date} | {webinar.time}</p>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(webinar.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </AdminLayout>
  );
}

export default ManageWebinars;