import { NavLink } from "react-router-dom";
import "../styles/sidebar.css";

function Sidebar({ role }) {
  return (
    <aside className="sidebar">
      <NavLink
        to={
          role === "Student" ? "/student-dashboard" :
          role === "Staff" ? "/staff-dashboard" :
          role === "Admin" ? "/admin-dashboard" :
          "/"
        }
        className="sidebar-header-link"
      >
        <h3>{role} Panel</h3>
      </NavLink>

      <nav className="sidebar-links">
        {role === "Student" && (
          <>
            <NavLink to="/student-view" className="link">My Attendance</NavLink>
            <NavLink to="/percentage" className="link">Percentage</NavLink>
            <NavLink to="/profile" className="link">Profile</NavLink>
            <NavLink to="/marks" className="link">Exam Marks</NavLink>
          </>
        )}

        {role === "Staff" && (
          <>
            <NavLink to="/staff-dashboard" className="link">Dashboard</NavLink>
            <NavLink to="/attendance" className="link">Attendance</NavLink>
            <NavLink to="/marks-entry" className="link">Marks Entry</NavLink>
          </>
        )}

        {role === "Admin" && (
          <>
            <NavLink to="/admin-dashboard" className="link">Dashboard</NavLink>
            <NavLink to="/manage-users" className="link">Manage Users</NavLink>
          </>
        )}
      </nav>
    </aside>
  );
}

export default Sidebar;
