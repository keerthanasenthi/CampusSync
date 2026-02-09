export const STUDENT_SAMPLE_DATA = {
  student: {
    name: "Arjun Verma",
    rollNo: "101",
    class: "10A",
    email: "arjun.verma@student.com",
    subjects: ["Mathematics", "Physics", "Chemistry"]
  },

  teachers: {
    Mathematics: "Dr. Rajesh Kumar",
    Physics: "Mr. Arun Singh",
    Chemistry: "Ms. Neha Gupta"
  },

  attendance: {
    Mathematics: { present: 17, total: 20 },
    Physics: { present: 17, total: 20 },
    Chemistry: { present: 17, total: 20 }
  },

  dailyAttendance: [
    { subject: "Mathematics", date: "2024-01-20", status: "Present" },
    { subject: "Physics", date: "2024-01-20", status: "Present" },
    { subject: "Chemistry", date: "2024-01-20", status: "Absent" },
    { subject: "Mathematics", date: "2024-01-19", status: "Present" }
  ],

  marks: {
    Mathematics: { midterm: 34, practical: 19, final: 55 },
    Physics: { midterm: 33, practical: 15, final: 63 },
    Chemistry: { midterm: 43, practical: 33, final: 35 }
  },

  performance: {
    Mathematics: { attendance: 81, marks: 74, participation: 91, grade: "A" },
    Physics: { attendance: 87, marks: 91, participation: 70, grade: "A" },
    Chemistry: { attendance: 78, marks: 66, participation: 72, grade: "B" }
  }
};
