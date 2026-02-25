import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

const menuItems = [
  { to: "/admin/dashboard", label: "Dashboard", icon: "📊" },
  { to: "/admin/professors", label: "Professors", icon: "👨‍🏫" },
  { to: "/admin/departments", label: "Departments", icon: "🏛️" },
  { to: "/admin/courses", label: "Courses", icon: "📚" },
  { to: "/admin/grades", label: "Grades", icon: "📝" },
  { to: "/admin/course-registration", label: "Semesters", icon: "🗓️" },
  { to: "/admin/news", label: "News", icon: "📰" },
  { to: "/admin/schedules", label: "Schedules", icon: "📅" },
  { to: "/admin/settings", label: "Settings", icon: "⚙️" },
];

export default function Sidebar() {
  const [showLevels, setShowLevels] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const containerRef = useRef(null);

  useEffect(() => {
    if (location.pathname.includes("/admin/students")) setShowLevels(true);
    else setShowLevels(false);
  }, [location]);

  useEffect(() => {
    const onDocClick = (ev) => {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(ev.target)) setShowLevels(false);
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  const handleStudentsClick = (e) => {
    e && e.preventDefault();
    setShowLevels((s) => !s);
    navigate("/admin/students");
  };

  const isStudentsActive = location.pathname.includes("/admin/students");

  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">
        🎓 SIS Portal
      </h2>

      <nav className="sidebar-menu">
        {/* Students with submenu */}
        <div ref={containerRef} style={{ position: "relative" }}>
          <a
            href="#"
            onClick={handleStudentsClick}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              color: isStudentsActive ? "#fff" : "#94a3b8",
              textDecoration: "none",
              padding: "11px 14px",
              borderRadius: 12,
              fontSize: 14,
              fontWeight: isStudentsActive ? 700 : 500,
              background: isStudentsActive
                ? "linear-gradient(135deg, #4f46e5, #7c3aed)"
                : "transparent",
              transition: "all 0.2s",
            }}
          >
            <span>🎓</span> Students
            <span style={{ marginLeft: "auto", fontSize: 10, opacity: 0.7 }}>
              {showLevels ? "▲" : "▼"}
            </span>
          </a>

          {showLevels && (
            <div style={{ paddingLeft: 12, marginTop: 4, display: "flex", flexDirection: "column", gap: 2 }}>
              {[1, 2, 3, 4].map((lvl) => (
                <NavLink
                  key={lvl}
                  to={`/admin/students/Level%20${lvl}`}
                  onClick={() => setShowLevels(false)}
                  style={{ fontSize: 13, padding: "7px 14px", borderRadius: 8, color: "#64748b", textDecoration: "none", transition: "all 0.2s" }}
                >
                  └ Level {lvl}
                </NavLink>
              ))}
            </div>
          )}
        </div>

        {/* Other menu items */}
        {menuItems.map((item) => (
          <NavLink key={item.to} to={item.to}>
            <span>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div style={{
        padding: "16px 20px",
        borderTop: "1px solid rgba(255,255,255,0.07)",
        fontSize: 12,
        color: "#475569",
        textAlign: "center",
      }}>
        FCI · Arish University © 2025
      </div>
    </aside>
  );
}
