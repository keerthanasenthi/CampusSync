import studentsImg from "../assets/students.jpg";
import "../styles/home.css";

function Home() {
  return (
    <div className="home-wrapper">

      {/* TOP CARD WITH IMAGE */}
      <div className="home-card">
        <div className="home-image">
          <img src={studentsImg} alt="Students" />
        </div>

        <div className="home-content">
          <h1>CampusSync</h1>
          <p>
            A modern solution for managing attendance digitally with analytics,
            reports, and role-based access.
          </p>
        </div>
      </div>

      {/* FEATURE CARDS */}
      <div className="feature-cards">
        <div className="feature-card green">
          <h3>📊 Smart Attendance</h3>
          <p>
            Mark and manage attendance digitally with real-time updates and accuracy.
          </p>
        </div>

        <div className="feature-card yellow">
          <h3>📚 Student Records</h3>
          <p>
            Maintain complete student data including attendance percentage and reports.
          </p>
        </div>

        <div className="feature-card blue">
          <h3>🧑‍🏫 Staff Dashboard</h3>
          <p>
            Staff can mark attendance, manage students, and download reports.
          </p>
        </div>

        <div className="feature-card pink">
          <h3>🎓 Admin Control</h3>
          <p>
            Admin can manage staff, students, and monitor the entire system.
          </p>
        </div>
      </div>

    </div>
  );
}

export default Home;
