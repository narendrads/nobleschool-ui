import { FaFacebook, FaInstagram, FaYoutube, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import logo from "../assets/noblelogo.jpg";
function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6 px-6 md:px-20">

      <div className="grid md:grid-cols-4 gap-10">

        {/* SCHOOL INFO */}
        
        <div>
        
          <h2 className="text-2xl font-bold mb-4 text-blue-400">
            NOBLE EM School
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Building the leaders of tomorrow through quality education,
            innovation, and discipline.
          </p>
        </div>

       {/* QUICK LINKS */}
<div>
  <h3 className="font-semibold mb-4">Quick Links</h3>

  <ul className="space-y-2 text-gray-400 text-sm">

    <li>
      <Link to="/" className="hover:text-white transition">
        Home
      </Link>
    </li>

    <li>
      <Link to="/about" className="hover:text-white transition">
        About
      </Link>
    </li>

    <li>
      <Link to="/admissions" className="hover:text-white transition">
        Admissions
      </Link>
    </li>

    <li>
      <Link to="/gallery" className="hover:text-white transition">
        Gallery
      </Link>
    </li>

    <li>
      <Link to="/contact" className="hover:text-white transition">
        Contact
      </Link>
    </li>

  </ul>
</div>

        {/* CONTACT INFO */}
        <div>
          <h3 className="font-semibold mb-4">Contact</h3>
          <ul className="space-y-3 text-gray-400 text-sm">

            <li className="flex items-center gap-2">
              <FaMapMarkerAlt />#NH 42, Donkumanipalle,Thumisi Road, Santhipuram Andhra Pradesh 517423
            </li>

            <li className="flex items-center gap-2">
              <FaPhone /> +91 6302602340
            </li>

            <li className="flex items-center gap-2">
              <FaEnvelope /> school@email.com
            </li>

          </ul>
        </div>

        {/* SOCIAL MEDIA */}
        <div>
          <h3 className="font-semibold mb-4">Follow Us</h3>

          <div className="flex gap-4 text-xl">

            <a href="#" className="hover:text-blue-500">
              <FaFacebook />
            </a>

            <a href="#" className="hover:text-pink-500">
              <FaInstagram />
            </a>

            <a href="#" className="hover:text-red-500">
              <FaYoutube />
            </a>

          </div>

        </div>

      </div>

      {/* DIVIDER */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
        © 2026 KSDCN IT Solutions. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;