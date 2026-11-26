import React, { useState } from 'react';
import {
  ClipboardCheck,
  Plus,
  Clock,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  FileSpreadsheet,
  QrCode,
  Calendar,
  LogOut,
  LogIn,
  X,
  Search
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useHostel } from '../../context/HostelContext';
import { ExportService } from '../../services/exportService';

export const AttendanceModule: React.FC = () => {
  const { currentUser, role, users } = useAuth();
  const {
    attendance,
    gatePasses,
    markAttendance,
    requestGatePass,
    updateGatePassStatus,
  } = useHostel();

  const isStaff = role === 'admin' || role === 'warden';

  const [activeTab, setActiveTab] = useState<'daily' | 'gatepasses'>('daily');

  // Gate pass request modal
  const [isPassModalOpen, setIsPassModalOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [outTime, setOutTime] = useState('');
  const [expectedInTime, setExpectedInTime] = useState('');

  // Daily attendance marking for warden
  const [selectedStudentForAttendance, setSelectedStudentForAttendance] = useState('');
  const [attendanceStatus, setAttendanceStatus] = useState<'present' | 'absent' | 'on_leave' | 'late'>('present');
  const [remarks, setRemarks] = useState('');
  const [searchUser, setSearchUser] = useState('');

  // Student specific logs
  const userAttendance = attendance.filter(
    a => isStaff || a.studentId === currentUser?.id
  );
  const userGatePasses = gatePasses.filter(
    gp => isStaff || gp.studentId === currentUser?.id
  );

  const presentCount = userAttendance.filter(a => a.status === 'present').length;
  const attendancePercentage = userAttendance.length > 0
    ? Math.round((presentCount / userAttendance.length) * 100)
    : 95;

  const handleGatePassSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    requestGatePass({
      studentId: currentUser.id,
      studentName: currentUser.name,
      roomNumber: currentUser.roomNumber || 'B-204',
      hostelName: currentUser.hostelName || 'Aryabhatta Boys Residence',
      reason,
      outTime: outTime || new Date().toISOString().slice(0, 16).replace('T', ' '),
      expectedInTime: expectedInTime || '21:30',
    });

    setIsPassModalOpen(false);
    setReason('');
  };

  const handleMarkAttendanceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentForAttendance) return;
    markAttendance(selectedStudentForAttendance, attendanceStatus, remarks);
    setRemarks('');
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <ClipboardCheck className="w-6 h-6 text-teal-600" />
            <span>Attendance & Hostel Entry Management</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Simulated biometric check-in, late arrival records, and automated gate pass approval logs
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {!isStaff && (
            <button
              type="button"
              onClick={() => setIsPassModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/25 flex items-center gap-1.5 transition-transform active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Request Gate Pass</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => ExportService.exportAttendanceCSV(attendance)}
            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5 transition-colors"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Simulated Hardware Notice */}
      <div className="p-3.5 rounded-2xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/80 text-xs text-blue-800 dark:text-blue-300 flex items-start gap-2.5">
        <Clock className="w-4 h-4 flex-shrink-0 mt-0.5 text-blue-600" />
        <div>
          <span className="font-bold">Hardware Integration Notice:</span> Daily entry and gate logs are generated via simulated electronic biometric sensors and warden authorization terminals. Actual campus deployment seamlessly interfaces with RFID turnstiles and biometric readers.
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl glass-card border border-slate-200 dark:border-slate-800">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Overall Attendance Rate
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <h3 className="text-3xl font-extrabold text-teal-600 dark:text-teal-400">
              {attendancePercentage}%
            </h3>
            <span className="text-xs font-semibold text-slate-400">
              {presentCount} sessions present
            </span>
          </div>
        </div>

        <div className="p-5 rounded-3xl glass-card border border-slate-200 dark:border-slate-800">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Approved Gate Passes
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <h3 className="text-3xl font-extrabold text-blue-600 dark:text-blue-400">
              {userGatePasses.length}
            </h3>
            <span className="text-xs font-semibold text-slate-400">Authorized logs</span>
          </div>
        </div>

        <div className="p-5 rounded-3xl glass-card border border-slate-200 dark:border-slate-800">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Late Entry Incidents
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <h3 className="text-3xl font-extrabold text-amber-600 dark:text-amber-400">
              {userGatePasses.filter(gp => gp.isLate).length}
            </h3>
            <span className="text-xs font-semibold text-slate-400">Requires warden review</span>
          </div>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="flex bg-slate-100 dark:bg-slate-800/80 p-1 rounded-2xl w-fit border border-slate-200 dark:border-slate-700">
        <button
          type="button"
          onClick={() => setActiveTab('daily')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'daily'
              ? 'bg-white dark:bg-slate-700 text-brand-600 dark:text-white shadow-sm'
              : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
          }`}
        >
          Daily Attendance Ledger
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('gatepasses')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'gatepasses'
              ? 'bg-white dark:bg-slate-700 text-brand-600 dark:text-white shadow-sm'
              : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
          }`}
        >
          Hostel Gate Pass & Entry/Exit Logs
        </button>
      </div>

      {/* TAB 1: DAILY ATTENDANCE */}
      {activeTab === 'daily' && (
        <div className="space-y-4">
          {/* Warden Mark Attendance Panel */}
          {isStaff && (
            <div className="p-5 rounded-3xl glass-card border border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mb-3">
                Warden Attendance Verification Desk
              </h3>
              <form onSubmit={handleMarkAttendanceSubmit} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div className="sm:col-span-2">
                  <select
                    required
                    value={selectedStudentForAttendance}
                    onChange={e => setSelectedStudentForAttendance(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    <option value="">-- Choose Resident Student --</option>
                    {users
                      .filter(u => u.role === 'student')
                      .map(u => (
                        <option key={u.id} value={u.id}>
                          {u.name} (Room {u.roomNumber || 'B-204'})
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <select
                    value={attendanceStatus}
                    onChange={e => setAttendanceStatus(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    <option value="present">Present (Verified)</option>
                    <option value="late">Late Arrival</option>
                    <option value="on_leave">Approved Leave</option>
                    <option value="absent">Absent / Missing</option>
                  </select>
                </div>

                <div>
                  <button
                    type="submit"
                    className="w-full py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-sm transition-colors"
                  >
                    Record Status
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Attendance Table */}
          <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                  <th className="pb-3 font-bold">Date</th>
                  <th className="pb-3 font-bold">Student Name</th>
                  <th className="pb-3 font-bold">Room</th>
                  <th className="pb-3 font-bold">Entry Time</th>
                  <th className="pb-3 font-bold">Status</th>
                  <th className="pb-3 font-bold">Verification Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {userAttendance.map(att => (
                  <tr key={att.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                    <td className="py-3 font-semibold text-slate-800 dark:text-slate-200">
                      {att.date}
                    </td>
                    <td className="py-3 font-bold text-slate-900 dark:text-white">
                      {att.studentName}
                    </td>
                    <td className="py-3 text-slate-600 dark:text-slate-300">
                      {att.roomNumber}
                    </td>
                    <td className="py-3 text-slate-600 dark:text-slate-300 font-mono text-[11px]">
                      {att.entryTime || '08:45 PM'}
                    </td>
                    <td className="py-3">
                      <span
                        className={`px-2.5 py-1 text-[10px] font-extrabold uppercase rounded-full ${
                          att.status === 'present'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : att.status === 'late'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            : att.status === 'on_leave'
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                        }`}
                      >
                        {att.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-3 text-slate-500 dark:text-slate-400">
                      {att.remarks || 'Biometric regular pass'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: GATE PASSES */}
      {activeTab === 'gatepasses' && (
        <div className="space-y-4">
          <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                  <th className="pb-3 font-bold">Student</th>
                  <th className="pb-3 font-bold">Room</th>
                  <th className="pb-3 font-bold">Purpose / Destination</th>
                  <th className="pb-3 font-bold">Departure Time</th>
                  <th className="pb-3 font-bold">Expected In</th>
                  <th className="pb-3 font-bold">Status</th>
                  {isStaff && <th className="pb-3 font-bold text-right">Action</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {userGatePasses.map(gp => (
                  <tr key={gp.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                    <td className="py-3 font-bold text-slate-900 dark:text-white">
                      {gp.studentName}
                    </td>
                    <td className="py-3 text-slate-600 dark:text-slate-300">
                      {gp.roomNumber}
                    </td>
                    <td className="py-3 text-slate-700 dark:text-slate-300 max-w-xs truncate">
                      {gp.reason}
                    </td>
                    <td className="py-3 text-slate-500 text-[11px] font-mono">
                      {gp.outTime}
                    </td>
                    <td className="py-3 text-slate-500 text-[11px] font-mono">
                      {gp.expectedInTime}
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-1.5">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                          {gp.status}
                        </span>
                        {gp.isLate && (
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                            Late
                          </span>
                        )}
                      </div>
                    </td>
                    {isStaff && (
                      <td className="py-3 text-right">
                        {gp.status !== 'returned' && (
                          <button
                            type="button"
                            onClick={() =>
                              updateGatePassStatus(
                                gp.id,
                                'returned',
                                new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                              )
                            }
                            className="px-2.5 py-1 rounded-lg bg-teal-50 text-teal-700 hover:bg-teal-100 text-[11px] font-bold"
                          >
                            Mark Returned
                          </button>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* REQUEST GATE PASS MODAL */}
      {isPassModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-md rounded-3xl glass-card shadow-2xl p-6 border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setIsPassModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1">
              Apply for Electronic Gate Pass
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              Required for campus exit beyond standard curfew hours.
            </p>

            <form onSubmit={handleGatePassSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Purpose / Destination
                </label>
                <input
                  type="text"
                  required
                  value={reason}
                  onChange={e => setReason(e.target.value)}
                  placeholder="e.g. Department project / Library study session"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Out Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    value={outTime}
                    onChange={e => setOutTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Expected Return Time
                  </label>
                  <input
                    type="time"
                    required
                    value={expectedInTime}
                    onChange={e => setExpectedInTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/25"
              >
                Submit Electronic Request
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
