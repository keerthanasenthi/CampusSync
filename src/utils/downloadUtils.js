import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

/**
 * Download Attendance Data as Excel
 */
export const downloadAttendanceExcel = (attendanceData, subject, date, fileName = 'attendance.xlsx') => {
  try {
    const worksheet = XLSX.utils.json_to_sheet(attendanceData);
    
    // Set column widths
    const colWidths = [
      { wch: 8 },  // Roll No
      { wch: 20 }, // Name
      { wch: 25 }, // Email
      { wch: 10 }, // Class
      { wch: 12 }  // Status
    ];
    worksheet['!cols'] = colWidths;

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Attendance');
    
    // Add metadata
    const metaData = XLSX.utils.json_to_sheet([
      { 'Subject': subject },
      { 'Date': date },
      { 'Generated': new Date().toLocaleString() }
    ]);
    XLSX.utils.book_append_sheet(workbook, metaData, 'Metadata');

    XLSX.writeFile(workbook, `${subject}_attendance_${date}.xlsx`);
  } catch (error) {
    console.error('Error downloading Excel:', error);
    alert('Error generating Excel file');
  }
};

/**
 * Download Marks Data as Excel
 */
export const downloadMarksExcel = (marksData, subject, fileName = 'marks.xlsx') => {
  try {
    const worksheet = XLSX.utils.json_to_sheet(marksData);
    
    // Set column widths
    const colWidths = [
      { wch: 8 },  // Roll No
      { wch: 20 }, // Name
      { wch: 25 }, // Email
      { wch: 10 }, // Class
      { wch: 12 }  // Marks
    ];
    worksheet['!cols'] = colWidths;

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Marks');
    
    // Add metadata
    const metaData = XLSX.utils.json_to_sheet([
      { 'Subject': subject },
      { 'Generated': new Date().toLocaleString() }
    ]);
    XLSX.utils.book_append_sheet(workbook, metaData, 'Metadata');

    XLSX.writeFile(workbook, `${subject}_marks.xlsx`);
  } catch (error) {
    console.error('Error downloading Excel:', error);
    alert('Error generating Excel file');
  }
};

/**
 * Download Table as PDF
 */
export const downloadTablePDF = async (elementId, fileName = 'report.pdf', title = 'Report') => {
  try {
    const element = document.getElementById(elementId);
    if (!element) {
      alert('Table element not found');
      return;
    }

    const canvas = await html2canvas(element, {
      scale: 2,
      logging: false,
      useCORS: true,
      backgroundColor: '#ffffff'
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pageWidth - 20;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 10;

    // Add title
    pdf.setFontSize(16);
    pdf.text(title, 10, 8);
    position = 20;

    // Add image
    pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    // Add multiple pages if needed
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    // Add footer with timestamp
    const pageCount = pdf.internal.getNumberOfPages();
    pdf.setFontSize(10);
    for (let i = 1; i <= pageCount; i++) {
      pdf.setPage(i);
      pdf.text(`Generated on ${new Date().toLocaleString()}`, 10, pageHeight - 8);
      pdf.text(`Page ${i} of ${pageCount}`, pageWidth - 30, pageHeight - 8);
    }

    pdf.save(fileName);
  } catch (error) {
    console.error('Error downloading PDF:', error);
    alert('Error generating PDF file');
  }
};

/**
 * Prepare Attendance Data for Download
 */
export const prepareAttendanceData = (students, attendance) => {
  return students.map((student) => {
    const record = attendance.find(a => a.studentName === student.name);
    return {
      'Roll No': student.rollNo || '-',
      'Student Name': student.name,
      'Email': student.email,
      'Class': student.class || '-',
      'Status': record ? record.status : 'Not Marked'
    };
  });
};

/**
 * Prepare Marks Data for Download
 */
export const prepareMarksData = (students, marks, savedMarks) => {
  return students.map((student) => {
    const marksValue = marks[student.name] || savedMarks[student.name] || '-';
    return {
      'Roll No': student.rollNo || '-',
      'Student Name': student.name,
      'Email': student.email,
      'Class': student.class || '-',
      'Marks': marksValue
    };
  });
};
