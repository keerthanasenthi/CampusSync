import Sidebar from "../components/Sidebar";
import { STUDENT_SAMPLE_DATA } from "../utils/studentSampleData";
import "../styles/studentDashboard.css";
import "../styles/dashboardLayout.css";

function StudentDashboard() {
  const { student, teachers, attendance, marks } = STUDENT_SAMPLE_DATA;

  const getAttendancePercentage = (subject) => {
    const data = attendance[subject];
    return ((data.present / data.total) * 100).toFixed(1);
  };

  const getTotalMarks = (subject) => {
    const m = marks[subject];
    return m.midterm + m.practical + m.final;
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="Student" />

      <div className="dashboard-content">

        <h1>Student Dashboard</h1>

        {/* Welcome */}
        <div className="subject-info">
          <h3>
            Welcome, <span>{student.name}</span>
          </h3>
          <p>
            Total Subjects: <strong>{student.subjects.length}</strong>
          </p>
        </div>

        {/* ================= SUBJECTS & TEACHERS ================= */}
        <div className="section">
          <h2>My Subjects & Teachers</h2>

          <table className="data-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Teacher</th>
              </tr>
            </thead>
            <tbody>
              {student.subjects.map((subject) => (
                <tr key={subject}>
                  <td><strong>{subject}</strong></td>
                  <td>{teachers[subject]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ================= ATTENDANCE OVERVIEW ================= */}
        <div className="section">
          <h2>Attendance Overview</h2>

          <table className="data-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Present</th>
                <th>Percentage</th>
              </tr>
            </thead>
            <tbody>
              {student.subjects.map((subject) => {
                const percentage = getAttendancePercentage(subject);
                const isSafe = percentage >= 75;

                return (
                  <tr key={subject}>
                    <td>{subject}</td>
                    <td>
                      {attendance[subject].present}/{attendance[subject].total}
                    </td>
                    <td>
                      <div className="attendance-cell">

                        <div className="percentage-bar">
                          <div
                            className={`percentage-fill ${
                              isSafe ? "good" : "poor"
                            }`}
                            style={{ width: `${percentage}%` }}
                          >
                            {percentage}%
                          </div>
                        </div>

                        {isSafe ? (
                          <span className="attendance-safe">
                            ✓ Safe
                          </span>
                        ) : (
                          <span className="attendance-warning">
                            ⚠ Below 75%
                          </span>
                        )}

                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* ================= MARKS ================= */}
        <div className="section">
          <h2>My Marks</h2>

          <table className="data-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Total Marks</th>
              </tr>
            </thead>
            <tbody>
              {student.subjects.map((subject) => (
                <tr key={subject}>
                  <td>{subject}</td>
                  <td>
                    <strong>{getTotalMarks(subject)}</strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default StudentDashboard;
