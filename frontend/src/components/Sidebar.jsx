import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const linkStyle = (path) =>
    `block px-4 py-2 rounded-lg ${
      location.pathname === path
        ? "bg-indigo-600 text-white"
        : "hover:bg-indigo-500 hover:text-white"
    }`;

  return (
    <div className="w-64 bg-slate-900 text-gray-300 p-6">
      <h2 className="text-2xl font-bold mb-8 text-white">
        Teacher Panel
      </h2>

      <nav className="space-y-3">
        <Link to="/" className={linkStyle("/")}>Dashboard</Link>
        <Link to="/students" className={linkStyle("/students")}>Students</Link>
        <Link to="/attendance" className={linkStyle("/attendance")}>Attendance</Link>
        <Link to="/assignments" className={linkStyle("/assignments")}>Assignments</Link>
      </nav>
    </div>
  );
}
