import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import { getRegistrations, getWebinars } from "../data/storage";

function ManageRegistrations() {
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    const allRegistrations = getRegistrations();
    const webinars = getWebinars();

    // Only keep registrations whose webinar still exists
    const validRegistrations = allRegistrations
      .map((reg) => {
        const webinar = webinars.find(
          (w) => w.id === reg.webinarId
        );

        if (!webinar) return null; // Skip deleted webinar

        return {
          name: reg.name,
          email: reg.email,
          webinarTitle: webinar.title
        };
      })
      .filter(Boolean); // remove null values

    setRegistrations(validRegistrations);
  }, []);

  return (
    <AdminLayout>
      <div className="registrations-container">
        <h1>Manage Registrations</h1>

        <div className="registrations-table-wrapper">
          {registrations.length === 0 ? (
            <div className="empty-registrations">
              No valid registrations available.
            </div>
          ) : (
            <table className="registrations-table">
              <thead>
                <tr>
                  <th>Attendee</th>
                  <th>Email</th>
                  <th>Webinar</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {registrations.map((reg, index) => (
                  <tr key={index}>
                    <td>{reg.name}</td>
                    <td>{reg.email}</td>
                    <td>{reg.webinarTitle}</td>
                    <td>
                      <span className="status-badge">
                        Upcoming
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

export default ManageRegistrations;