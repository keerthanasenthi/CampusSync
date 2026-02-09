import { useEffect, useState, useCallback } from "react";
import Sidebar from "../components/Sidebar";
import "../styles/dashboardLayout.css";
import "../styles/manage-users.css";

function ManageUsers() {
  const [activeTab, setActiveTab] = useState("staff");
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({});
  const [editingId, setEditingId] = useState(null);

  /* LOAD USERS */
  const loadUsers = useCallback(() => {
    const key = activeTab === "staff" ? "staffList" : "studentList";
    const data = JSON.parse(localStorage.getItem(key)) || [];
    setUsers(data);
  }, [activeTab]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  /* HANDLE INPUT */
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  /* ADD / UPDATE */
  const handleSave = () => {
    const key = activeTab === "staff" ? "staffList" : "studentList";
    const list = JSON.parse(localStorage.getItem(key)) || [];

    if (editingId) {
      const updated = list.map((u) =>
        u.id === editingId ? { ...u, ...formData } : u
      );
      localStorage.setItem(key, JSON.stringify(updated));
    } else {
      const newUser = {
        ...formData,
        id: activeTab === "staff" ? `STAFF${Date.now()}` : `STU${Date.now()}`,
      };
      localStorage.setItem(key, JSON.stringify([...list, newUser]));
    }

    setFormData({});
    setEditingId(null);
    loadUsers();
  };

  const handleEdit = (user) => {
    setFormData(user);
    setEditingId(user.id);
  };

  const handleDelete = (id) => {
    const key = activeTab === "staff" ? "staffList" : "studentList";
    const list = JSON.parse(localStorage.getItem(key)) || [];
    localStorage.setItem(
      key,
      JSON.stringify(list.filter((u) => u.id !== id))
    );
    loadUsers();
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="Admin" />

      <div className="dashboard-content manage-users-container">
        <h1>Manage Users</h1>

        {/* STAFF / STUDENT TABS */}
        <div className="user-tabs">
          <button
            className={`user-tab staff ${activeTab === "staff" ? "active" : ""}`}
            onClick={() => {
              setActiveTab("staff");
              setFormData({});
              setEditingId(null);
            }}
          >
            Staff
          </button>

          <button
            className={`user-tab student ${
              activeTab === "student" ? "active" : ""
            }`}
            onClick={() => {
              setActiveTab("student");
              setFormData({});
              setEditingId(null);
            }}
          >
            Students
          </button>
        </div>

        {/* FORM */}
        <div className="user-form">
          <input name="name" placeholder="Name" value={formData.name || ""} onChange={handleChange} />
          <input name="email" placeholder="Email" value={formData.email || ""} onChange={handleChange} />

          {activeTab === "staff" && (
            <>
              <input name="subject" placeholder="Subject" value={formData.subject || ""} onChange={handleChange} />
              <input name="department" placeholder="Department" value={formData.department || ""} onChange={handleChange} />
            </>
          )}

          {activeTab === "student" && (
            <>
              <input name="rollNo" placeholder="Roll No" value={formData.rollNo || ""} onChange={handleChange} />
              <input name="class" placeholder="Class" value={formData.class || ""} onChange={handleChange} />
            </>
          )}

          <button className="add-user-btn" onClick={handleSave}>
            {editingId ? "Update" : "Add"} {activeTab}
          </button>
        </div>

        {/* TABLE */}
        <table className="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              {activeTab === "staff" ? (
                <>
                  <th>Subject</th>
                  <th>Department</th>
                </>
              ) : (
                <>
                  <th>Roll No</th>
                  <th>Class</th>
                </>
              )}
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>

                {activeTab === "staff" ? (
                  <>
                    <td>{u.subject}</td>
                    <td>{u.department}</td>
                  </>
                ) : (
                  <>
                    <td>{u.rollNo}</td>
                    <td>{u.class}</td>
                  </>
                )}

                <td className="actions">
                  <button className="btn-edit" onClick={() => handleEdit(u)}>
                    ✏ Edit
                  </button>
                  <button className="btn-delete" onClick={() => handleDelete(u.id)}>
                    🗑 Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageUsers;
