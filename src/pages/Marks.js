import Sidebar from "../components/Sidebar";
import { STUDENT_SAMPLE_DATA } from "../utils/studentSampleData";
import "../styles/marks.css";
import "../styles/dashboardLayout.css";

function Marks() {
  const { student, marks } = STUDENT_SAMPLE_DATA;

  const getGrade = (total) => {
    if (total >= 90) return "A+";
    if (total >= 80) return "A";
    if (total >= 70) return "B";
    if (total >= 60) return "C";
    return "D";
  };

  const totals = Object.values(marks).map(
    m => m.midterm + m.practical + m.final
  );

  return (
    <div className="dashboard-layout">
      <Sidebar role="Student" />

      <div className="dashboard-content marks-container">
        <h1>🎓 Exam Marks</h1>

        <div className="student-name">
          <strong>Student Name:</strong> {student.name}
        </div>

        {/* Summary */}
        <div className="marks-summary">
          <div className="summary-card">
            <div className="summary-label">Average Marks</div>
            <div className="summary-value">
              {Math.round(totals.reduce((a, b) => a + b, 0) / totals.length)}
            </div>
          </div>

          <div className="summary-card">
            <div className="summary-label">Highest Marks</div>
            <div className="summary-value">{Math.max(...totals)}</div>
          </div>

          <div className="summary-card">
            <div className="summary-label">Lowest Marks</div>
            <div className="summary-value">{Math.min(...totals)}</div>
          </div>

          <div className="summary-card">
            <div className="summary-label">Total Subjects</div>
            <div className="summary-value">{totals.length}</div>
          </div>
        </div>

        {/* Table */}
        <div className="marks-table-section">
          <h3>Subject-wise Marks Details</h3>
          <table className="marks-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Midterm</th>
                <th>Practical</th>
                <th>Final</th>
                <th>Total</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              {Object.keys(marks).map(sub => {
                const m = marks[sub];
                const total = m.midterm + m.practical + m.final;
                return (
                  <tr key={sub}>
                    <td className="subject-name">{sub}</td>
                    <td className="marks-cell">{m.midterm}</td>
                    <td className="marks-cell">{m.practical}</td>
                    <td className="marks-cell">{m.final}</td>
                    <td className="total-marks">{total}</td>
                    <td>
                      <span className="grade-badge">
                        {getGrade(total)}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Marks;
