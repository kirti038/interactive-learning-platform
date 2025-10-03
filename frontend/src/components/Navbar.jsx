import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation(); // for active link styling

  const linkClasses = (path) =>
    `mx-4 text-gray-700 font-medium hover:text-blue-500 ${
      location.pathname === path ? "text-blue-600" : ""
    }`;

  return (
    <nav className="bg-gray-100 shadow-md p-4 flex items-center">
      <Link to="/" className={linkClasses("/")}>
        Home
      </Link>
      <Link to="/dashboard" className={linkClasses("/dashboard")}>
        Dashboard
      </Link>
      <Link to="/login" className={linkClasses("/login")}>
        Login
      </Link>
      <Link to="/register" className={linkClasses("/register")}>
        Register
      </Link>
    </nav>
  );
}
