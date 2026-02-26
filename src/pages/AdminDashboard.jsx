import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import { getWebinars, getRegistrations } from "../data/storage";

function AdminDashboard() {
  const [totalWebinars, setTotalWebinars] = useState(0);
  const [totalRegistrations, setTotalRegistrations] = useState(0);
  const [totalAttendees, setTotalAttendees] = useState(0);

  useEffect(() => {
    const webinars = getWebinars();
    const registrations = getRegistrations();

    setTotalWebinars(webinars.length);
    setTotalRegistrations(registrations.length);

    // Count unique attendees (by email)
    const uniqueEmails = new Set(
      registrations.map((r) => r.email)
    );

    setTotalAttendees(uniqueEmails.size);
  }, []);

  return (
    <AdminLayout>
      <div className="admin-dashboard">
        <h1>Admin Dashboard</h1>
        <p>Manage webinars, registrations, and resources</p>

        <div className="admin-stats-grid">
          <div className="admin-stat-card">
            <h2>{totalWebinars}</h2>
            <p>Total Webinars</p>
          </div>

          <div className="admin-stat-card">
            <h2>{totalRegistrations}</h2>
            <p>Total Registrations</p>
          </div>

          <div className="admin-stat-card">
            <h2>{totalAttendees}</h2>
            <p>Total Attendees</p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

export default AdminDashboard;