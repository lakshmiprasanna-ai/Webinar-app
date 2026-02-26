function ResourceCard({ name, type }) {
  return (
    <div className="resource-card">
      <h4>{name}</h4>
      <p>{type}</p>
      <button>Download</button>
    </div>
  );
}

export default ResourceCard;