import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [role, setRole] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);

  // 🔄 Sync auth state on route change
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedRole = localStorage.getItem("role");

    if (
      !storedToken ||
      storedToken === "null" ||
      storedToken === "undefined"
    ) {
      setToken(null);
      setRole(null);
    } else {
      setToken(storedToken);
      setRole(storedRole);
    }
  }, [location.pathname]); // 🔥 KEY FIX

  const logout = () => {
    localStorage.clear();
    setRole(null);
    setToken(null);
    navigate("/login");
  };

  const isStudent = role === "STUDENT";
  const isTeacher = role === "TEACHER";

  return (
    <nav className="navbar">
      <div className="nav-left">
        <h3 className="logo">Online Exam Portal</h3>
      </div>

      <div className="nav-right">
        <NavLink to="/" className="nav-link">
          Home
        </NavLink>

        {/* 🔓 NOT LOGGED IN */}
        {!token && (
          <>
            <NavLink to="/register" className="nav-link">
              Register
            </NavLink>
            <NavLink to="/login" className="nav-link">
              Student Login
            </NavLink>
            <NavLink to="/teacher/login" className="nav-link">
              Teacher Login
            </NavLink>
          </>
        )}

        {/* 👨‍🎓 STUDENT */}
        {token && isStudent && (
          <NavLink to="/exams" className="nav-link">
            Exams
          </NavLink>
        )}

        {/* 👩‍🏫 TEACHER */}
        {token && isTeacher && (
          <NavLink to="/teacher/create-exam" className="nav-link">
            Teacher Dashboard
          </NavLink>
        )}

        {/* 🚪 LOGOUT */}
        {token && (
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
