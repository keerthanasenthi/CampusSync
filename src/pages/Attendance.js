import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { attendanceAPI } from "../api";
import { getCurrentStaff, getStudentsForSubject } from "../utils/sampleData";
import jsPDF from "jspdf";
import "../styles/attendance.css";
import "../styles/dashboardLayout.css";

function Attendance() {
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [staffInfo, setStaffInfo] = useState(null);

  /* =============================
     LOAD STAFF + STUDENTS
  ============================= */
  useEffect(() => {
    const staff = getCurrentStaff();
    const subjectStudents = getStudentsForSubject(staff.subject);

    setStaffInfo(staff);
    setSubject(staff.subject);
    setStudents(subjectStudents);

    // 🔥 Load already saved attendance (EDITABLE)
    attendanceAPI.getAttendance(staff.subject, date).then((res) => {
      setAttendance(res.data || []);
    });
  }, [date]);

  /* =============================
     MARK ATTENDANCE
  ============================= */
  const markAttendance = (studentName, status) => {
    setAttendance((prev) => {
      const updated = [...prev];
      const existing = updated.find(
        (a) => a.studentName === studentName
      );

      if (existing) {
        existing.status = status;
      } else {
        updated.push({ studentName, status });
      }
      return updated;
    });
  };

  /* =============================
     SAVE ATTENDANCE (IMPORTANT)
  ============================= */
  const saveAttendance = async () => {
    if (attendance.length === 0) {
      alert("Please mark attendance first");
      return;
    }

    try {
      for (const a of attendance) {
        await attendanceAPI.markAttendance({
          subjectName: subject,   // 🔥 MUST be subjectName
          date,
          studentName: a.studentName,
          status: a.status
        });
      }

      alert("✅ Attendance saved successfully!");
    } catch (error) {
      console.error(error);
      alert("❌ Failed to save attendance");
    }
  };

  /* =============================
     DOWNLOAD PDF (NO EXTRA LIB)
  ============================= */
  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.text("Attendance Report", 10, 10);
    doc.text(`Staff: ${staffInfo?.name}`, 10, 20);
    doc.text(`Subject: ${subject}`, 10, 30);
    doc.text(`Date: ${date}`, 10, 40);

    let y = 55;
    students.forEach((stu, index) => {
      const status =
        attendance.find((a) => a.studentName === stu.name)?.status ||
        "Not Marked";

      doc.text(`${index + 1}. ${stu.name} - ${status}`, 10, y);
      y += 8;
    });

    doc.save(`Attendance_${subject}_${date}.pdf`);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="Staff" />

      <div className="dashboard-content">
        <h1>✓ Mark Attendance</h1>

        {staffInfo && (
          <div className="staff-info-bar">
            <span>
              <strong>Staff:</strong> {staffInfo.name}
            </span>
            <span>
              <strong>Subject:</strong> {subject}
            </span>
          </div>
        )}

        <div className="date-selector">
          <label>Select Date:</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <table className="attendance-table">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Present</th>
              <th>Absent</th>
            </tr>
          </thead>
          <tbody>
            {students.map((stu) => {
              const status =
                attendance.find((a) => a.studentName === stu.name)?.status;

              return (
                <tr key={stu.id}>
                  <td>{stu.name}</td>
                  <td>
                    <button
                      className={`btn-present ${
                        status === "Present" ? "active" : ""
                      }`}
                      onClick={() =>
                        markAttendance(stu.name, "Present")
                      }
                    >
                      ✓
                    </button>
                  </td>
                  <td>
                    <button
                      className={`btn-absent ${
                        status === "Absent" ? "active" : ""
                      }`}
                      onClick={() =>
                        markAttendance(stu.name, "Absent")
                      }
                    >
                      ✕
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="attendance-actions">
          <button
            className="btn-save-attendance"
            onClick={saveAttendance}
          >
            💾 Save Attendance
          </button>

          <button
            className="btn-download-pdf"
            onClick={downloadPDF}
          >
            📄 Download PDF
          </button>
        </div>
      </div>
    </div>
  );
}

export default Attendance;
