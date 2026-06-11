import "../styles/about.css";

function About() {
  return (
    <div className="about-wrapper">
      <div className="about-hero">
        <h1>CampusSync</h1>
        <p>
          A modern academic management system designed to streamline
          administrative and academic workflows.
        </p>
      </div>

      <div className="about-container">

        <div className="about-card">
          <h2>🎓 Project Overview</h2>
          <p>
            This CampusSync enables centralized management of students,
            staff, subjects, attendance, and marks through a role-based system.
            It simulates real-world ERP behavior used in educational institutions.
          </p>
        </div>

        <div className="about-card">
          <h2>⚙️ Core Features</h2>
          <ul>
            <li>Role-Based Authentication</li>
            <li>User & Subject Management</li>
            <li>Subject-wise Attendance Tracking</li>
            <li>Marks Entry & Performance Monitoring</li>
            <li>Real-time Data Synchronization</li>
          </ul>
        </div>

        <div className="about-card">
          <h2>🏗️ Architecture</h2>
          <p>
            Admin manages users and subjects. Staff operates on assigned
            subjects. Students monitor attendance and academic performance.
            The system is modular and scalable for backend integration.
          </p>
        </div>

        <div className="about-card">
          <h2>🚀 Technology Stack</h2>
          <p>
            React.js,role-based routing, and clean CSS-based UI architecture.
          </p>
        </div>

      </div>
    </div>
  );
}

export default About;