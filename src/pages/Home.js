import studentsImg from "../assets/students.jpg";
import "../styles/home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-wrapper">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-text">
          <h1>CampusSync</h1>
          <p>
            A complete College ERP system to manage attendance, academics,
            and administration with secure role-based access.
          </p>

          <div className="hero-buttons">
            <Link to="/login" className="primary-btn">
              Get Started
            </Link>
            <Link to="/about" className="secondary-btn">
              Learn More
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img src={studentsImg} alt="ERP Illustration" />
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features-section">

        <div className="feature-card card1">
          <h3>📊 Smart Attendance</h3>
          <p>
            Subject-wise digital attendance tracking with real-time updates.
          </p>
        </div>

        <div className="feature-card card2">
          <h3>📚 Student Records</h3>
          <p>
            Maintain academic records, performance analytics, and reports.
          </p>
        </div>

        <div className="feature-card card3">
          <h3>🧑‍🏫 Staff Dashboard</h3>
          <p>
            Faculty can manage subjects, attendance, and marks efficiently.
          </p>
        </div>

        <div className="feature-card card4">
          <h3>🎓 Admin Control</h3>
          <p>
            Complete control over users, subject allocation, and operations.
          </p>
        </div>

      </section>

    </div>
  );
}

export default Home;