import DashboardLayout from "../layouts/DashboardLayout";
import ResourceCard from "../components/ResourceCard";

function Resources() {
  return (
    <DashboardLayout>
      <h1>Learning Resources</h1>
      <p>Access recordings, slides, and materials</p>

      <div className="grid">
        <ResourceCard name="Session Recording" type="Video" />
        <ResourceCard name="Marketing Strategy Guide 2026" type="PDF" />
        <ResourceCard name="Presentation Slides" type="Slides" />
      </div>
    </DashboardLayout>
  );
}

export default Resources;