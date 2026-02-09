import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import "../styles/dashboardLayout.css";
import "../styles/admin-dashboard.css";
import { initializeSampleData } from "../utils/sampleData";

function AdminDashboard() {
  const [staffCount, setStaffCount] = useState(0);
  const [studentCount, setStudentCount] = useState(0);

  useEffect(() => {
    // ✅ STEP 1: Ensure sample data exists
    initializeSampleData();

    // ✅ STEP 2: Function to read counts
    const updateCounts = () => {
      const staff =
        JSON.parse(localStorage.getItem("staffList")) || [];
      const students =
        JSON.parse(localStorage.getItem("studentList")) || [];

      setStaffCount(staff.length);
      setStudentCount(students.length);
    };

    // ✅ STEP 3: Initial load
    updateCounts();

    // ✅ STEP 4: Interval for live updates
    const interval = setInterval(updateCounts, 1000);

    // ✅ STEP 5: Cleanup
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="dashboard-layout">
      <Sidebar role="Admin" />

      <div className="dashboard-content admin-dashboard-page">
        <h1>Admin Dashboard</h1>
        <p className="subtitle">System Overview</p>

        <div className="admin-cards">
          {/* STAFF */}
          <div className="admin-card staff-card">
            <div className="icon">👨‍🏫</div>
            <h3>Total Staff</h3>
            <p className="count">{staffCount}</p>
          </div>

          {/* STUDENTS */}
          <div className="admin-card student-card">
            <div className="icon">🎓</div>
            <h3>Total Students</h3>
            <p className="count">{studentCount}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
