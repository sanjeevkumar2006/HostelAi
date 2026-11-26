import { Complaint, Room, AttendanceRecord, PaymentTransaction } from '../types';

export const ExportService = {
  /**
   * Generates and downloads a CSV file with properly escaped cells
   */
  downloadCSV(filename: string, headers: string[], rows: (string | number)[][]) {
    const csvContent = [
      headers.map(h => `"${String(h).replace(/"/g, '""')}"`).join(','),
      ...rows.map(row =>
        row.map(cell => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(',')
      ),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  },

  /**
   * Exports room allocation data to CSV
   */
  exportRoomsCSV(rooms: Room[]) {
    const headers = ['Hostel', 'Floor', 'Room Number', 'Type', 'Capacity', 'Occupied', 'Status', 'Monthly Rent (INR)', 'Occupant Students'];
    const rows = rooms.map(r => [
      r.hostelName,
      r.floor,
      r.roomNumber,
      r.type.toUpperCase(),
      r.capacity,
      r.occupiedBeds,
      r.status.toUpperCase(),
      r.monthlyRent,
      r.beds.filter(b => b.isOccupied).map(b => b.studentName).join('; ')
    ]);
    this.downloadCSV('HostelAI_Room_Allocations', headers, rows);
  },

  /**
   * Exports complaints to CSV
   */
  exportComplaintsCSV(complaints: Complaint[]) {
    const headers = ['Ref No', 'Title', 'Category', 'Priority', 'Status', 'Student Name', 'Room', 'Hostel', 'Submitted At', 'Assigned To', 'Resolution'];
    const rows = complaints.map(c => [
      c.referenceNo,
      c.title,
      c.category.toUpperCase(),
      c.priority.toUpperCase(),
      c.status.toUpperCase(),
      c.studentName,
      c.roomNumber,
      c.hostelName,
      new Date(c.submittedAt).toLocaleString(),
      c.assignedTo || 'Unassigned',
      c.resolutionNotes || 'None'
    ]);
    this.downloadCSV('HostelAI_Complaints_Report', headers, rows);
  },

  /**
   * Exports attendance to CSV
   */
  exportAttendanceCSV(records: AttendanceRecord[]) {
    const headers = ['Date', 'Student Name', 'Room', 'Status', 'Entry Time', 'Exit Time', 'Remarks'];
    const rows = records.map(a => [
      a.date,
      a.studentName,
      a.roomNumber,
      a.status.toUpperCase(),
      a.entryTime || 'N/A',
      a.exitTime || 'N/A',
      a.remarks || ''
    ]);
    this.downloadCSV('HostelAI_Attendance_Report', headers, rows);
  },

  /**
   * Exports payment ledger to CSV
   */
  exportPaymentsCSV(payments: PaymentTransaction[]) {
    const headers = ['Receipt No', 'Transaction Ref', 'Student Name', 'Room', 'Amount (INR)', 'Payment Mode', 'Date', 'Status'];
    const rows = payments.map(p => [
      p.receiptNumber,
      p.transactionRef,
      p.studentName,
      p.roomNumber,
      p.amount,
      p.paymentMethod,
      new Date(p.paidAt).toLocaleDateString(),
      p.status.toUpperCase()
    ]);
    this.downloadCSV('HostelAI_Fee_Collections', headers, rows);
  },

  /**
   * Generates a clean printable PDF preview window
   */
  printReport(title: string, htmlContent: string) {
    const printWindow = window.open('', '_blank', 'width=900,height=700');
    if (!printWindow) {
      alert('Please allow popups to view and print reports.');
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${title} - HostelAI Official Report</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 32px; color: #1e293b; }
            .header { border-bottom: 2px solid #2563eb; padding-bottom: 16px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center; }
            .logo { font-size: 24px; font-weight: 800; color: #1d4ed8; letter-spacing: -0.5px; }
            .meta { font-size: 12px; color: #64748b; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 13px; }
            th { background: #f1f5f9; text-align: left; padding: 10px; border-bottom: 2px solid #cbd5e1; color: #334155; }
            td { padding: 9px 10px; border-bottom: 1px solid #e2e8f0; }
            tr:nth-child(even) { background-color: #f8fafc; }
            .badge { display: inline-block; padding: 3px 8px; border-radius: 9999px; font-size: 11px; font-weight: 600; text-transform: uppercase; }
            .badge-green { background: #dcfce7; color: #15803d; }
            .badge-blue { background: #dbeafe; color: #1d4ed8; }
            .badge-orange { background: #ffedd5; color: #c2410c; }
            .footer { margin-top: 40px; border-top: 1px solid #e2e8f0; padding-top: 12px; font-size: 11px; color: #94a3b8; display: flex; justify-content: space-between; }
            @media print {
              button { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <div class="logo">🏨 HostelAI – Smart Hostel Assistant</div>
              <div class="meta">Official System Generated Report • Generated: ${new Date().toLocaleString()}</div>
            </div>
            <button onclick="window.print()" style="padding: 8px 16px; background: #2563eb; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 600;">Print / Save as PDF</button>
          </div>
          <h2>${title}</h2>
          <div>${htmlContent}</div>
          <div class="footer">
            <span>Confidential & Internal Campus Document</span>
            <span>HostelAI Smart Management Platform</span>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
  }
};
