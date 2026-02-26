import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

function DashboardLayout({ children }) {
  return (
    <div className="layout">
      <Sidebar />

      <div className="content-area">
        <Topbar />
        <div className="content">{children}</div>
      </div>
    </div>
  );
}

export default DashboardLayout;