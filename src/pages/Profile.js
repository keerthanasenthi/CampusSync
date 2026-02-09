import Sidebar from "../components/Sidebar";
import { STUDENT_SAMPLE_DATA } from "../utils/studentSampleData";
import "../styles/profile.css";
import "../styles/dashboardLayout.css";

function Profile() {
  const { student, performance } = STUDENT_SAMPLE_DATA;

  return (
    <div className="dashboard-layout">
      <Sidebar role="Student" />

      <div className="dashboard-content">
        <div className="profile-container">

          <h1>👤 My Profile & Overall Performance</h1>

          {/* Student Card */}
          <div className="student-info-card">
            <div className="info-header">
              <h2>{student.name}</h2>
              <span className="roll-no">Roll: {student.rollNo}</span>
            </div>

            <div className="info-details">
              <div className="info-row">
                <span className="label">Class</span>
                <span className="value">{student.class}</span>
              </div>

              <div className="info-row">
                <span className="label">Email</span>
                <span className="value">{student.email}</span>
              </div>

              <div className="info-row">
                <span className="label">Subjects</span>
                <span className="value">{student.subjects.join(", ")}</span>
              </div>
            </div>
          </div>

          {/* Subject Performance */}
          <div className="subject-performance-section">
            <h3>📚 Subject-wise Performance</h3>
            <table className="performance-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Attendance</th>
                  <th>Marks</th>
                  <th>Participation</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody>
                {Object.keys(performance).map(sub => (
                  <tr key={sub}>
                    <td className="subject-name">{sub}</td>
                    <td><span className="badge">{performance[sub].attendance}%</span></td>
                    <td><span className="badge">{performance[sub].marks}</span></td>
                    <td><span className="badge">{performance[sub].participation}%</span></td>
                    <td>
                      <span className="grade-badge">
                        {performance[sub].grade}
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

export default Profile;
