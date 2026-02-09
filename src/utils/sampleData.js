/**
 * Centralized Sample Data for the Smart Attendance System
 * This ensures consistent data across all pages
 */

export const SAMPLE_STAFF_LIST = [
  {
    id: "STAFF001",
    name: "Dr. Rajesh Kumar",
    email: "staff@gmail.com",
    subject: "Mathematics",
    department: "Science",
    phone: "9876543210",
    qualification: "M.Tech",
    experience: 8
  },
  {
    id: "STAFF002",
    name: "Ms. Priya Sharma",
    email: "staff@gmail.com",
    subject: "English",
    department: "Humanities",
    phone: "9876543211",
    qualification: "M.A",
    experience: 6
  },
  {
    id: "STAFF003",
    name: "Mr. Arun Singh",
    email: "staff@gmail.com",
    subject: "Physics",
    department: "Science",
    phone: "9876543212",
    qualification: "M.Sc",
    experience: 10
  },
  {
    id: "STAFF004",
    name: "Ms. Neha Gupta",
    email: "staff@gmail.com",
    subject: "Chemistry",
    department: "Science",
    phone: "9876543213",
    qualification: "M.Sc",
    experience: 5
  },
  {
    id: "STAFF005",
    name: "Mr. Vikram Patel",
    email: "staff@gmail.com",
    subject: "History",
    department: "Humanities",
    phone: "9876543214",
    qualification: "M.A",
    experience: 12
  }
];

export const SAMPLE_STUDENT_LIST = [
  {
    id: "STU001",
    name: "Arjun Verma",
    email: "arjun.verma@student.com",
    subjects: ["Mathematics", "Physics", "Chemistry"],
    rollNo: "101",
    class: "10A"
  },
  {
    id: "STU002",
    name: "Ananya Singh",
    email: "ananya.singh@student.com",
    subjects: ["Mathematics", "Physics", "Chemistry"],
    rollNo: "102",
    class: "10A"
  },
  {
    id: "STU003",
    name: "Rohit Sharma",
    email: "rohit.sharma@student.com",
    subjects: ["Mathematics", "English", "History"],
    rollNo: "103",
    class: "10A"
  },
  {
    id: "STU004",
    name: "Divya Reddy",
    email: "divya.reddy@student.com",
    subjects: ["English", "History", "Chemistry"],
    rollNo: "104",
    class: "10B"
  },
  {
    id: "STU005",
    name: "Karan Joshi",
    email: "karan.joshi@student.com",
    subjects: ["Physics", "Chemistry", "Mathematics"],
    rollNo: "105",
    class: "10B"
  },
  {
    id: "STU006",
    name: "Pooja Malhotra",
    email: "pooja.malhotra@student.com",
    subjects: ["English", "History", "Physics"],
    rollNo: "106",
    class: "10B"
  },
  {
    id: "STU007",
    name: "Ravi Kumar",
    email: "ravi.kumar@student.com",
    subjects: ["Mathematics", "Physics", "English"],
    rollNo: "107",
    class: "10C"
  },
  {
    id: "STU008",
    name: "Shreya Desai",
    email: "shreya.desai@student.com",
    subjects: ["Chemistry", "Mathematics", "History"],
    rollNo: "108",
    class: "10C"
  }
];

/**
 * Initialize local storage with sample data if not already present
 */
export const initializeSampleData = () => {
  // Always ensure staffList has complete data with all fields
  const existingStaff = localStorage.getItem("staffList");
  if (!existingStaff) {
    localStorage.setItem("staffList", JSON.stringify(SAMPLE_STAFF_LIST));
  } else {
    // Check if existing data is complete, if not, update it
    try {
      const staffData = JSON.parse(existingStaff);
      const hasAllFields = staffData.every(staff => 
        staff.id && staff.name && staff.email && staff.subject && 
        staff.department && staff.phone && staff.qualification && staff.experience !== undefined
      );
      if (!hasAllFields) {
        localStorage.setItem("staffList", JSON.stringify(SAMPLE_STAFF_LIST));
      }
    } catch (e) {
      localStorage.setItem("staffList", JSON.stringify(SAMPLE_STAFF_LIST));
    }
  }

  if (!localStorage.getItem("studentList")) {
    localStorage.setItem("studentList", JSON.stringify(SAMPLE_STUDENT_LIST));
  }
  
  // Set default current user if not present
  if (!localStorage.getItem("currentUser")) {
    localStorage.setItem("currentUser", "Dr. Rajesh Kumar");
  }
};

/**
 * Get the current staff member with all details
 */
export const getCurrentStaff = () => {
  initializeSampleData();
  const currentUser = localStorage.getItem("currentUser");
  const staffList = JSON.parse(localStorage.getItem("staffList")) || SAMPLE_STAFF_LIST;
  
  let staff = staffList.find(s => s.name === currentUser || s.email === currentUser);
  
  // If not found, return first staff with all fields
  if (!staff) {
    staff = staffList[0] || SAMPLE_STAFF_LIST[0];
    localStorage.setItem("currentUser", staff.name);
  }
  
  // Ensure all fields are present
  return {
    id: staff.id || "N/A",
    name: staff.name || "N/A",
    email: staff.email || "N/A",
    subject: staff.subject || "N/A",
    department: staff.department || "N/A",
    phone: staff.phone || "N/A",
    qualification: staff.qualification || "N/A",
    experience: staff.experience || 0
  };
};

/**
 * Get students for a specific subject
 */
export const getStudentsForSubject = (subject) => {
  initializeSampleData();
  const studentList = JSON.parse(localStorage.getItem("studentList")) || SAMPLE_STUDENT_LIST;
  return studentList.filter(student => student.subjects.includes(subject));
};
