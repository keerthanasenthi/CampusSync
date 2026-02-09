import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import {
  getCurrentStaff,
  getStudentsForSubject,
  initializeSampleData,
} from "../utils/sampleData";
import "../styles/staff-dashboard.css";

function StaffDashboard() {
  const [staffInfo, setStaffInfo] = useState(null);
  const [students, setStudents] = useState([]);
  const [subject, setSubject] = useState("");

  useEffect(() => {
    initializeSampleData();

    const staff = getCurrentStaff();
    const studentList = getStudentsForSubject(staff.subject);

    setStaffInfo(staff);
    setStudents(studentList);
    setSubject(staff.subject);
  }, []);

  return (
    <div className="dashboard-layout">
      <Sidebar role="Staff" />

      <div className="dashboard-content">
        <h1>Staff Dashboard</h1>

        {/* ================= STAFF DETAILS ================= */}
        {staffInfo && (
          <div className="staff-profile-card">
            <h2>👨‍🏫 Staff Details</h2>

            <div className="profile-details">
              <div className="detail-row">
                <span className="detail-label">Name</span>
                <span className="detail-value">{staffInfo.name}</span>
              </div>

              <div className="detail-row">
                <span className="detail-label">Staff ID</span>
                <span className="detail-value">{staffInfo.id}</span>
              </div>

              <div className="detail-row">
                <span className="detail-label">Email</span>
                <span className="detail-value">{staffInfo.email}</span>
              </div>

              <div className="detail-row">
                <span className="detail-label">Department</span>
                <span className="detail-value">
                  {staffInfo.department || "N/A"}
                </span>
              </div>

              <div className="detail-row">
                <span className="detail-label">Subject</span>
                <span className="detail-value">{subject}</span>
              </div>
            </div>
          </div>
        )}

        {/* ================= STUDENT COUNT ================= */}
        <div className="student-summary-card">
          <h3>👨‍🎓 Total Students</h3>
          <p className="student-count">{students.length}</p>
        </div>

        {/* ================= STUDENT LIST ================= */}
        <div className="section">
          <h2>📋 Student List</h2>

          {students.length > 0 ? (
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Student Name</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                {students.map((stu, index) => (
                  <tr key={stu.id}>
                    <td>{index + 1}</td>
                    <td>
                      <strong>{stu.name}</strong>
                    </td>
                    <td>{stu.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="no-data">
              <p>No students assigned</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default StaffDashboard;
