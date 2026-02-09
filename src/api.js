// Frontend-only API simulation using localStorage

// Demo credentials
const demoUsers = {
  'admin@gmail.com': { password: 'admin123', role: 'admin' },
  'staff@gmail.com': { password: 'staff123', role: 'staff' },
  'student@gmail.com': { password: 'student123', role: 'student' }
};

// Helper functions
const getFromStorage = (key) => JSON.parse(localStorage.getItem(key)) || [];
const setToStorage = (key, data) => localStorage.setItem(key, JSON.stringify(data));

// Auth API
export const authAPI = {
  login: (email, password) => {
    return new Promise((resolve, reject) => {
      const user = demoUsers[email];
      if (user && user.password === password) {
        resolve({
          data: {
            token: 'demo-token',
            role: user.role
          }
        });
      } else {
        reject({ response: { status: 401 } });
      }
    });
  }
};

// User API
export const userAPI = {
  getUsers: (type) => {
    return new Promise((resolve) => {
      const data = getFromStorage(type === 'staff' ? 'staffList' : 'studentList');
      resolve({ data });
    });
  },
  updateUser: (id, data, type) => {
    return new Promise((resolve) => {
      const list = getFromStorage(type === 'staff' ? 'staffList' : 'studentList');
      const updatedList = list.map(user => user.id === id ? { ...user, ...data } : user);
      setToStorage(type === 'staff' ? 'staffList' : 'studentList', updatedList);
      resolve({ data: updatedList.find(u => u.id === id) });
    });
  },
  deleteUser: (id, type) => {
    return new Promise((resolve) => {
      const list = getFromStorage(type === 'staff' ? 'staffList' : 'studentList');
      const updatedList = list.filter(user => user.id !== id);
      setToStorage(type === 'staff' ? 'staffList' : 'studentList', updatedList);
      resolve();
    });
  }
};

// Subject API (for staff subjects)
export const subjectAPI = {
  getSubjects: () => {
    return new Promise((resolve) => {
      const staffList = getFromStorage('staffList');
      const subjects = staffList.map(staff => ({ id: staff.id, name: staff.subject, staffId: staff.id }));
      resolve({ data: subjects });
    });
  }
};

// Attendance API
export const attendanceAPI = {
  markAttendance: (data) => {
    return new Promise((resolve) => {
      const attendanceData = getFromStorage('attendanceData') || {};
      const { subjectName, date, studentName, status } = data;
      if (!attendanceData[subjectName]) attendanceData[subjectName] = {};
      if (!attendanceData[subjectName][date]) attendanceData[subjectName][date] = [];
      const existing = attendanceData[subjectName][date].find(a => a.studentName === studentName);
      if (existing) {
        existing.status = status;
      } else {
        attendanceData[subjectName][date].push({ studentName, status });
      }
      setToStorage('attendanceData', attendanceData);
      resolve();
    });
  },
  getAttendance: (subjectName, date) => {
    return new Promise((resolve) => {
      const attendanceData = getFromStorage('attendanceData') || {};
      const data = attendanceData[subjectName]?.[date] || [];
      resolve({ data });
    });
  },
  getStudentAttendance: (studentName) => {
    return new Promise((resolve) => {
      const attendanceData = getFromStorage('attendanceData') || {};
      const studentAttendance = {};
      Object.keys(attendanceData).forEach(subject => {
        studentAttendance[subject] = {};
        Object.keys(attendanceData[subject]).forEach(date => {
          const record = attendanceData[subject][date].find(a => a.studentName === studentName);
          if (record) {
            studentAttendance[subject][date] = record.status;
          }
        });
      });
      resolve({ data: studentAttendance });
    });
  }
};

// Marks API
export const marksAPI = {
  enterMarks: (data) => {
    return new Promise((resolve) => {
      const marksData = getFromStorage('marksData') || {};
      const { subjectName, studentName, marks } = data;
      if (!marksData[subjectName]) marksData[subjectName] = [];
      const existing = marksData[subjectName].find(m => m.studentName === studentName);
      if (existing) {
        existing.marks = marks;
      } else {
        marksData[subjectName].push({ studentName, marks });
      }
      setToStorage('marksData', marksData);
      resolve();
    });
  },
  getMarks: (subjectName) => {
    return new Promise((resolve) => {
      const marksData = getFromStorage('marksData') || {};
      const data = marksData[subjectName] || [];
      resolve({ data });
    });
  },
  getStudentMarks: (studentName) => {
    return new Promise((resolve) => {
      const marksData = getFromStorage('marksData') || {};
      const studentMarks = {};
      Object.keys(marksData).forEach(subject => {
        const mark = marksData[subject].find(m => m.studentName === studentName);
        if (mark) {
          studentMarks[subject] = mark.marks;
        }
      });
      resolve({ data: studentMarks });
    });
  }
};
