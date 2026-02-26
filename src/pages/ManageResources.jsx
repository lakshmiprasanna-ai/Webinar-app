import DashboardLayout from "../layouts/DashboardLayout";

function ManageResources() {
  return (
    <DashboardLayout>
      <h1>Manage Resources</h1>

      <div className="resource-card">
        <h3>Session Recording</h3>
        <p>Uploaded: 2/18/2026</p>
        <button>Delete</button>
      </div>

      <div className="resource-card">
        <h3>Marketing Strategy Guide 2026</h3>
        <p>Uploaded: 2/18/2026</p>
        <button>Delete</button>
      </div>
    </DashboardLayout>
  );
}

export default ManageResources;