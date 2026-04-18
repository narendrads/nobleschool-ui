import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/noblelogo.jpg"; // 👈 import your logo

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const isAdmin = localStorage.getItem("admin");

  const logout = () => {
    localStorage.removeItem("admin");
    navigate("/");
  };

  return (
    <nav className="fixed w-full z-50 bg-white/30 backdrop-blur-md shadow-sm">
      <div className="flex justify-between items-center px-6 py-4">

        {/* ✅ LOGO + TITLE */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img
            src={logo}
            alt="logo"
            className="w-15 h-15 object-contain rounded-full shadow-md"
          />
          <h1 className="text-xl font-bold text-blue-700">
            NOBLE EM SCHOOL
          </h1>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center font-medium text-gray-800">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/gallery" className="hover:text-blue-600">Gallery</Link>
          <Link to="/about" className="hover:text-blue-600">About</Link>
          <Link to="/admissions" className="hover:text-blue-600">Admissions</Link>
          <Link to="/contact" className="hover:text-blue-600">Contact</Link>

          {isAdmin ? (
            <button
              onClick={logout}
              className="bg-red-500 text-white px-4 py-1 rounded-lg"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="bg-blue-600 text-white px-4 py-1 rounded-lg"
            >
              Admin
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="flex flex-col bg-white p-4 md:hidden">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/admissions">Admissions</Link>
          <Link to="/contact">Contact</Link>

          <button
            onClick={() => navigate("/login")}
            className="bg-blue-600 text-white px-4 py-2 rounded mt-2"
          >
            Admin Login
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;