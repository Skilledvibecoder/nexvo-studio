import { useState } from "react";
import { Link } from "react-router-dom";

function ClientNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Order Track", path: "/track-order" },
    { name: "Dashboard", path: "/client-dashboard" },
  ];

  return (
    <nav className="bg-slate-950 text-white border-b border-slate-800 px-5 md:px-8 py-5 relative">
      <div className="flex justify-between items-center">
        <Link to="/" className="text-xl md:text-2xl font-bold">
          Nexvo Studio
        </Link>

        <div className="hidden md:flex gap-5 items-center">
          {links.map((link) => (
            <Link key={link.path} to={link.path} className="hover:text-blue-400">
              {link.name}
            </Link>
          ))}

          <Link
            to="/get-started"
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
          >
            Get Started
          </Link>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden bg-blue-600 px-4 py-2 rounded-lg"
        >
          ☰
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden mt-5 bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="hover:text-blue-400"
              >
                {link.name}
              </Link>
            ))}

            <Link
              to="/get-started"
              onClick={() => setMenuOpen(false)}
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-center"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default ClientNavbar;