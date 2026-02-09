import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authAPI } from "../api";
import "../styles/login.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await authAPI.login(email, password);
      const { role } = response.data;

      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", role);
      localStorage.setItem("currentUser", email);

      if (role === "student") navigate("/student-dashboard");
      if (role === "staff") navigate("/staff-dashboard");
      if (role === "admin") navigate("/admin-dashboard");
    } catch (err) {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="login-page">
      <h1>Login Portal</h1>

      {/* ✅ Demo Credentials Section */}
      <div className="demo-box">
        <h3>Demo Credentials</h3>
        <p><b>Student:</b> student@gmail.com | student123</p>
        <p><b>Staff:</b> staff@gmail.com | staff123</p>
        <p><b>Admin:</b> admin@gmail.com | admin123</p>
      </div>

      <form onSubmit={handleLogin} className="login-form">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
}

export default Login;
