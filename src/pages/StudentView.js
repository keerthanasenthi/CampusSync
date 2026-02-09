import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { initializeSampleData, SAMPLE_STUDENT_LIST } from "../utils/sampleData";
import "../styles/studentView.css";

function StudentView() {
  const [records, setRecords] = useState([]);
  const [filterSubject, setFilterSubject] = useState("All");
  const [subjects, setSubjects] = useState([]);

  // Generate mock daily attendance records
  const generateAttendanceRecords = (studentName, subjects) => {
    const records = [];
    const months = ["2024-01", "2024-02", "2024-03"];
    const daysInMonth = 20;
    
    subjects.forEach(subject => {
      for (let i = 1; i <= daysInMonth; i++) {
        const date = `${months[0]}-${String(i).padStart(2, '0')}`;
        const status = Math.random() > 0.15 ? "Present" : "Absent"; // 85% present
        records.push({
          subject,
          date,
          status
        });
      }
    });
    
    // Sort by date
    return records.sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  useEffect(() => {
    // Initialize sample data
    initializeSampleData();
    const studentList = JSON.parse(localStorage.getItem("studentList")) || SAMPLE_STUDENT_LIST;
    const student = studentList[0];
    
    setSubjects(student.subjects);
    const allRecords = generateAttendanceRecords(student.name, student.subjects);
    setRecords(allRecords);
  }, []);

  // Filter records by subject
  const filteredRecords = filterSubject === "All" 
    ? records 
    : records.filter(r => r.subject === filterSubject);

  const getPresentCount = () => {
    return filteredRecords.filter(r => r.status === "Present").length;
  };

  const getAbsentCount = () => {
    return filteredRecords.filter(r => r.status === "Absent").length;
  };

  const getPercentage = () => {
    if (filteredRecords.length === 0) return 0;
    return Math.round((getPresentCount() / filteredRecords.length) * 100);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="Student" />
      <div className="dashboard-content">
        <div className="student-view-container">
          <h1>📅 My Daily Attendance Records</h1>

          {/* Filter Section */}
          <div className="filter-section">
            <label>Filter by Subject:</label>
            <select value={filterSubject} onChange={(e) => setFilterSubject(e.target.value)}>
              <option value="All">All Subjects</option>
              {subjects.map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
          </div>

          {/* Stats Cards */}
          <div className="stats-cards">
            <div className="stat-card present-card">
              <div className="stat-label">Present Days</div>
              <div className="stat-value">{getPresentCount()}</div>
            </div>
            <div className="stat-card absent-card">
              <div className="stat-label">Absent Days</div>
              <div className="stat-value">{getAbsentCount()}</div>
            </div>
            <div className="stat-card percentage-card">
              <div className="stat-label">Attendance %</div>
              <div className="stat-value">{getPercentage()}%</div>
            </div>
            <div className="stat-card total-card">
              <div className="stat-label">Total Records</div>
              <div className="stat-value">{filteredRecords.length}</div>
            </div>
          </div>

          {/* Attendance Records Table */}
          <div className="attendance-table-section">
            <h3>Attendance History</h3>
            <table className="attendance-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecords.map((r, i) => (
                  <tr key={i} className={`status-${r.status.toLowerCase()}`}>
                    <td className="subject-col">{r.subject}</td>
                    <td className="date-col">{r.date}</td>
                    <td className="status-col">
                      <span className={`status-badge ${r.status.toLowerCase()}`}>
                        {r.status === "Present" ? "✓" : "✕"} {r.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentView;
