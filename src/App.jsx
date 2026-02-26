import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import UserDashboard from "./pages/UserDashboard";
import BrowseWebinars from "./pages/BrowseWebinars";
import MyWebinars from "./pages/MyWebinars";
import Resources from "./pages/Resources";
import AdminDashboard from "./pages/AdminDashboard";
import ManageWebinars from "./pages/ManageWebinars";
import ManageRegistrations from "./pages/ManageRegistrations";
import ManageResources from "./pages/ManageResources";
import Signup from "./pages/signup";
 import { useEffect } from "react";
function App() {
 

useEffect(() => {
  if (!localStorage.getItem("webinars")) {
    const dummyWebinars = [
      {
        id: 1,
        title: "Digital Marketing Strategies",
        category: "Marketing",
        date: "Feb 20, 2026",
        time: "11:00 AM",
        duration: "120 min",
        image: "https://images.unsplash.com/photo-1557838923-2985c318be48"
      },
      {
        id: 2,
        title: "Introduction to Machine Learning",
        category: "Data Science",
        date: "Feb 25, 2026",
        time: "2:00 PM",
        duration: "90 min",
        image: "https://images.unsplash.com/photo-1505685296765-3a2736de412f"
      }
    ];

    localStorage.setItem("webinars", JSON.stringify(dummyWebinars));
  }
}, []);
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
<Route path="/login" element={<Login />} />
<Route path="/signup" element={<Signup />} />

<Route path="/dashboard" element={<UserDashboard />} />
<Route path="/browse" element={<BrowseWebinars />} />
<Route path="/my-webinars" element={<MyWebinars />} />
<Route path="/resources" element={<Resources />} />

<Route path="/admin" element={<AdminDashboard />} />
<Route path="/admin/webinars" element={<ManageWebinars />} />
<Route path="/admin/registrations" element={<ManageRegistrations />} />
<Route path="/admin/resources" element={<ManageResources />} />
      </Routes>
    </Router>
  );
}

export default App;