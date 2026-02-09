export const marksAPI = {
  enterMarks({ subjectName, studentName, marks }) {
    const data = JSON.parse(localStorage.getItem("marks")) || [];

    const filtered = data.filter(
      m =>
        !(
          m.subjectName === subjectName &&
          m.studentName === studentName
        )
    );

    filtered.push({
      subjectName,
      studentName,
      marks
    });

    localStorage.setItem("marks", JSON.stringify(filtered));
    return Promise.resolve();
  },

  getMarks(subjectName) {
    const data = JSON.parse(localStorage.getItem("marks")) || [];

    const filtered = data.filter(
      m => m.subjectName === subjectName
    );

    return Promise.resolve({ data: filtered });
  }
};
