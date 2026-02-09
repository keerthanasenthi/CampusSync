import Sidebar from "../components/Sidebar";
import { STUDENT_SAMPLE_DATA } from "../utils/studentSampleData";
import "../styles/percentage.css";

function Percentage() {
  const attendance = STUDENT_SAMPLE_DATA.attendance;

  const present = Object.values(attendance).reduce((s, a) => s + a.present, 0);
  const total = Object.values(attendance).reduce((s, a) => s + a.total, 0);
  const absent = total - present;
  const percentage = Math.round((present / total) * 100);

  return (
    <div className="dashboard-layout">
      <Sidebar role="Student" />

      {/* 🔥 IMPORTANT: percentage-page class */}
      <div className="dashboard-content percentage-page">

        <h1>Attendance Percentage</h1>

        {/* Month selector (UI only – exam friendly) */}
        <div className="month-select">
          <label>Select Month:</label>
          <input type="month" defaultValue="2024-01" />
        </div>

        {/* Stats Cards */}
        <div className="stats-cards">
          <div className="stat-card green">
            Present<br />
            <span>{present}</span>
          </div>

          <div className="stat-card red">
            Absent<br />
            <span>{absent}</span>
          </div>

          <div className="stat-card blue">
            Attendance %<br />
            <span>{percentage}%</span>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="bar-chart">
          <h3>Overall Attendance</h3>

          <div
            className="bar present-bar"
            style={{ width: `${percentage}%` }}
          >
            Present {percentage}%
          </div>

          <div
            className="bar absent-bar"
            style={{ width: `${100 - percentage}%` }}
          >
            Absent {100 - percentage}%
          </div>
        </div>

      </div>
    </div>
  );
}

export default Percentage;
