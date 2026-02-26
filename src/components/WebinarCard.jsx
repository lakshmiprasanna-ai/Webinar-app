function WebinarCard({ title, category, instructor, date }) {
  return (
    <div className="webinar-card">
      <h3>{title}</h3>
      <p><b>Category:</b> {category}</p>
      <p><b>Instructor:</b> {instructor}</p>
      <p><b>Date:</b> {date}</p>
      <button>View Details</button>
    </div>
  );
}

export default WebinarCard;