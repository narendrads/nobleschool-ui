import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/admin" },
    { name: "Applications", path: "/admin/applications" },
    { name: "Updates", path: "/admin/updates" },
    { name: "Gallery", path: "/admin/gallery" },
  ];

  return (
   <div className="w-64 h-screen bg-gradient-to-b from-blue-700 to-indigo-800 text-white p-6 fixed shadow-xl">

      <h2 className="text-2xl font-bold mb-10">Admin Panel</h2>

      <nav className="flex flex-col gap-3">
        {menu.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`p-3 rounded-lg transition ${
              location.pathname === item.path
                ? "bg-white text-blue-700 font-semibold"
                : "hover:bg-blue-600"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </div>
  );
}

export default Sidebar;