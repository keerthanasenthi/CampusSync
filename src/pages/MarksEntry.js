import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { marksAPI } from "../api";
import { downloadMarksExcel, downloadTablePDF, prepareMarksData } from "../utils/downloadUtils";
import { getCurrentStaff, getStudentsForSubject, initializeSampleData } from "../utils/sampleData";
import "../styles/staff-marks.css";

function MarksEntry() {
  const [subject, setSubject] = useState("");
  const [students, setStudents] = useState([]);
  const [marks, setMarks] = useState({});
  const [staffInfo, setStaffInfo] = useState(null);
  const [savedMarks, setSavedMarks] = useState({});

  useEffect(() => {
    // Initialize sample data
    initializeSampleData();

    // Get current staff member
    const staff = getCurrentStaff();
    const students = getStudentsForSubject(staff.subject);

    setStaffInfo(staff);
    setSubject(staff.subject);
    setStudents(students);
  }, []);

  const saveMarks = async () => {
    try {
      let marksCount = 0;
      for (const stu of students) {
        if (marks[stu.name]) {
          await marksAPI.enterMarks({
            subjectName: subject,
            studentName: stu.name,
            marks: marks[stu.name]
          });
          marksCount++;
        }
      }
      setSavedMarks(marks);
      alert(`✓ Marks saved successfully for ${marksCount} student(s)!`);
      setMarks({});
    } catch (error) {
      console.error("Error saving marks:", error);
      alert("Error saving marks. Please try again.");
    }
  };

  const getStudentMarks = (studentName) => {
    return marks[studentName] || savedMarks[studentName] || "-";
  };

  const getMarksStats = () => {
    const enteredMarks = Object.values(marks).filter(m => m);
    if (enteredMarks.length === 0) return { avg: 0, total: 0 };
    const total = enteredMarks.reduce((sum, m) => sum + parseInt(m || 0), 0);
    return {
      avg: (total / enteredMarks.length).toFixed(2),
      total: enteredMarks.length
    };
  };

  const stats = getMarksStats();

  return (
    <div className="dashboard-layout">
      <Sidebar role="Staff" />
      <div className="dashboard-content">
        <div className="marks-entry-container">
          <div className="marks-header">
            <h1>📝 Enter Marks</h1>
            {staffInfo && (
              <div className="staff-info-bar">
                <span><strong>Staff:</strong> {staffInfo.name}</span>
                <span><strong>Subject:</strong> {subject}</span>
                <span><strong>Total Students:</strong> {students.length}</span>
              </div>
            )}
          </div>

          <div className="marks-stats">
            <div className="stat-box">
              <h4>Total Students</h4>
              <p className="stat-value">{students.length}</p>
            </div>
            <div className="stat-box">
              <h4>Marks Entered</h4>
              <p className="stat-value">{stats.total}</p>
            </div>
            <div className="stat-box">
              <h4>Average Marks</h4>
              <p className="stat-value">{stats.avg}</p>
            </div>
          </div>

          {students.length > 0 ? (
            <div className="marks-entry-wrapper" id="marks-entry-table-wrapper">
              <table className="marks-entry-table">
                <thead>
                  <tr>
                    <th>Roll No.</th>
                    <th>Student Name</th>
                    <th>Email</th>
                    <th>Class</th>
                    <th>Enter Marks (0-100)</th>
                    <th>Current Marks</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student.id}>
                      <td className="roll-no">{student.rollNo}</td>
                      <td className="student-name">
                        <strong>{student.name}</strong>
                      </td>
                      <td className="student-email">{student.email}</td>
                      <td className="student-class">{student.class}</td>
                      <td className="marks-input-cell">
                        <input
                          type="number"
                          placeholder="0-100"
                          min="0"
                          max="100"
                          value={marks[student.name] || ""}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (value === "" || (parseInt(value) >= 0 && parseInt(value) <= 100)) {
                              setMarks({
                                ...marks,
                                [student.name]: value
                              });
                            }
                          }}
                          className="marks-input"
                        />
                      </td>
                      <td className="current-marks">
                        <span className={`marks-badge ${getStudentMarks(student.name) !== '-' ? 'filled' : ''}`}>
                          {getStudentMarks(student.name)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="marks-actions">
                <button className="btn-save-marks" onClick={saveMarks}>
                  💾 Save All Marks
                </button>
                <button 
                  className="btn-download-excel"
                  onClick={() => {
                    const data = prepareMarksData(students, marks, savedMarks);
                    downloadMarksExcel(data, subject);
                  }}
                >
                  📊 Download Excel
                </button>
                <button 
                  className="btn-download-pdf"
                  onClick={() => {
                    downloadTablePDF('marks-entry-table-wrapper', `${subject}_marks.pdf`, `Marks Report - ${subject}`);
                  }}
                >
                  📄 Download PDF
                </button>
                <button 
                  className="btn-clear-marks" 
                  onClick={() => setMarks({})}
                >
                  🔄 Clear
                </button>
              </div>
            </div>
          ) : (
            <div className="no-data">
              <p>No students enrolled in this subject</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MarksEntry;
