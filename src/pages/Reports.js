import jsPDF from "jspdf";
import "../styles/reports.css";

function Reports() {
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Attendance Report", 20, 20);
    doc.text("Rahul - Present", 20, 40);
    doc.text("Priya - Absent", 20, 50);
    doc.save("attendance-report.pdf");
  };

  return (
    <div className="reports-page">
      <h1>Reports</h1>

      <button className="download-btn" onClick={exportPDF}>
        Download PDF
      </button>
    </div>
  );
}

export default Reports;
