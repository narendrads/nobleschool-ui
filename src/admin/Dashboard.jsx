import { Routes, Route } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import Stats from "./Stats";

import Applications from "./Applications";
import Updates from "./Updates";
import GalleryUpload from "./GalleryUpload";

function Dashboard() {
  return (
    <div className="flex">

      {/* Sidebar */}
      <Sidebar />

      {/* Content */}
      <div className="ml-64 flex-1 p-8 bg-gray-100 min-h-screen">

        <Topbar />

        <Routes>
          <Route path="/" element={<Stats />} />
          <Route path="applications" element={<Applications />} />
          <Route path="updates" element={<Updates />} />
          <Route path="gallery" element={<GalleryUpload />} />
        </Routes>

      </div>
    </div>
  );
}

export default Dashboard;