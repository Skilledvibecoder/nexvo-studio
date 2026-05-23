import { useState } from "react";
import { Link } from "react-router-dom";

function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuLinks = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Users", path: "/dashboard/users" },
    { name: "Add Service", path: "/dashboard/add-service" },
    { name: "Orders", path: "/dashboard/orders" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      <button
        onClick={() => setSidebarOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-blue-600 px-4 py-2 rounded-xl shadow-lg"
      >
        ☰
      </button>

      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/70 z-40 lg:hidden"
        ></div>
      )}

      <aside
        className={`
          fixed lg:static top-0 left-0 z-50 h-full w-80
          bg-slate-900 border-r border-slate-800 p-8
          transform transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-bold">
            Nexvo
            </h1>

            <p className="text-slate-400 text-base mt-2">
              Admin Panel
            </p>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-3xl"
          >
            ×
          </button>
        </div>

        <nav className="space-y-4">
          {menuLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setSidebarOpen(false)}
              className="block px-6 py-4 rounded-2xl hover:bg-slate-800 text-slate-200 text-lg font-medium transition-all"
            >
              {link.name}
            </Link>
          ))}

          <Link
            to="/"
            onClick={() => setSidebarOpen(false)}
            className="block w-full text-left px-6 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 mt-10 text-lg font-semibold transition-all"
          >
            ← Back to Home
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-6 md:p-10 pt-20 lg:pt-10 overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}

export default AdminLayout;