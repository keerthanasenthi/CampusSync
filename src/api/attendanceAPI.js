// src/api/attendanceAPI.js

const STORAGE_KEY = "attendance";

export const attendanceAPI = {
  // SAVE attendance (used by Staff Attendance page)
  enterAttendance({ subject, date, studentName, status }) {
    const records = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

    // remove old record for same student + subject + date
    const filtered = records.filter(
      r =>
        !(
          r.subject === subject &&
          r.date === date &&
          r.studentName === studentName
        )
    );

    filtered.push({
      subject,
      date,
      studentName,
      status
    });

    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));

    return Promise.resolve({ success: true });
  },

  // FETCH attendance (used by StaffDashboard)
  getAttendance(subject, date) {
    const records = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

    const data = records.filter(
      r => r.subject === subject && r.date === date
    );

    return Promise.resolve({ data });
  }
};
