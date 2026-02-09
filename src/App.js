import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect } from "react";

import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";

import StudentDashboard from "./pages/StudentDashboard";
import StaffDashboard from "./pages/StaffDashboard";
import AdminDashboard from "./pages/AdminDashboard";

import StudentView from "./pages/StudentView";
import Percentage from "./pages/Percentage";
import Profile from "./pages/Profile";
import Marks from "./pages/Marks";

import Attendance from "./pages/Attendance";
import MarksEntry from "./pages/MarksEntry";

import Analytics from "./pages/Analytics";
import ManageUsers from "./pages/ManageUsers";

import { initializeSampleData } from "./utils/sampleData";

function App() {
  useEffect(() => {
    initializeSampleData(); // ✅ SINGLE SOURCE OF DATA
  }, []);

  return (
    <Router>
      <Header />

      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />

        {/* Dashboards */}
        <Route path="/student-dashboard" element={
          <ProtectedRoute><StudentDashboard /></ProtectedRoute>
        } />

        <Route path="/staff-dashboard" element={
          <ProtectedRoute><StaffDashboard /></ProtectedRoute>
        } />

        <Route path="/admin-dashboard" element={
          <ProtectedRoute><AdminDashboard /></ProtectedRoute>
        } />

        {/* Student */}
        <Route path="/student-view" element={<ProtectedRoute><StudentView /></ProtectedRoute>} />
        <Route path="/percentage" element={<ProtectedRoute><Percentage /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/marks" element={<ProtectedRoute><Marks /></ProtectedRoute>} />

        {/* Staff */}
        <Route path="/attendance" element={<ProtectedRoute><Attendance /></ProtectedRoute>} />
        <Route path="/marks-entry" element={<ProtectedRoute><MarksEntry /></ProtectedRoute>} />

        {/* Admin */}
        <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
        <Route path="/manage-users" element={<ProtectedRoute><ManageUsers /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
