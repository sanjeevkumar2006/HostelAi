import React from 'react';
import {
  BedDouble,
  CreditCard,
  ClipboardCheck,
  UtensilsCrossed,
  LifeBuoy,
  Megaphone,
  CalendarCheck,
  Bot,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Clock,
  ShieldAlert,
  Plus
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useHostel } from '../../context/HostelContext';
import { DailyMessMenu } from '../../types';

interface StudentDashboardProps {
  onNavigate: (page: string) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ onNavigate }) => {
  const { currentUser } = useAuth();
  const {
    rooms,
    hostels,
    complaints,
    messMenus,
    attendance,
    payments,
    feeStructure,
    announcements,
    events,
  } = useHostel();

  const userRoom = rooms.find(
    r => r.id === currentUser?.roomId || r.roomNumber === currentUser?.roomNumber
  );
  const userHostel = hostels.find(h => h.id === currentUser?.hostelId);

  // Complaints
  const userComplaints = complaints.filter(c => c.studentId === currentUser?.id);
  const activeComplaints = userComplaints.filter(
    c => c.status !== 'resolved' && c.status !== 'rejected'
  );

  // Fee calculation
  const userPayments = payments.filter(
    p => p.studentId === currentUser?.id && p.status === 'success'
  );
  const totalPaid = userPayments.reduce((sum, p) => sum + p.amount, 0);
  const totalDue = feeStructure.totalAmount || 56000;
  const balancePending = Math.max(0, totalDue - totalPaid);

  // Attendance
  const userAttendance = attendance.filter(a => a.studentId === currentUser?.id);
  const presentDays = userAttendance.filter(a => a.status === 'present').length;
  const attendanceRate = userAttendance.length > 0
    ? Math.round((presentDays / userAttendance.length) * 100)
    : 95;

  // Today's mess menu
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const todayDay = days[new Date().getDay()] as DailyMessMenu['dayOfWeek'];
  const todayMenu = messMenus.find(m => m.dayOfWeek === todayDay) || messMenus[0];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-cyan-600 text-white p-6 sm:p-8 shadow-soft-lg">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-white text-xs font-bold mb-3 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Smart Student Hub</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome back, {currentUser?.name || 'Student'}! 👋
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-blue-100 font-normal">
              {currentUser?.hostelName || 'Aryabhatta Boys Residence'} • Room {currentUser?.roomNumber || 'B-204'} • ID: {currentUser?.studentId || 'STU-2024-089'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('ai-assistant')}
              className="px-4 py-2.5 rounded-xl bg-white text-blue-700 font-bold text-xs shadow-md hover:bg-blue-50 transition-all hover:scale-105 flex items-center gap-2"
            >
              <Bot className="w-4 h-4 text-blue-600" />
              <span>Ask AI Assistant</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('complaints')}
              className="px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs backdrop-blur-sm transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>New Complaint</span>
            </button>
          </div>
        </div>

        {/* Decorative backdrop shapes */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-xl pointer-events-none" />
      </div>

      {/* Primary Status Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Room Card */}
        <div
          onClick={() => onNavigate('room')}
          className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 hover:shadow-soft transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">My Room</span>
            <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
              <BedDouble className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {currentUser?.roomNumber || 'B-204'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {userRoom?.type ? userRoom.type.toUpperCase() : 'Double'} Occupancy • Floor {userRoom?.floor || 2}
            </p>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-blue-600 dark:text-blue-400 font-semibold">
            <span>View Room Details</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Fee Status Card */}
        <div
          onClick={() => onNavigate('fees')}
          className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 hover:shadow-soft transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Hostel Fee</span>
            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              ₹{balancePending.toLocaleString('en-IN')}
            </h3>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
              {balancePending === 0 ? (
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓ Fully Settled</span>
              ) : (
                `Due on ${feeStructure.dueDate}`
              )}
            </p>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-purple-600 dark:text-purple-400 font-semibold">
            <span>{balancePending === 0 ? 'View Receipts' : 'Pay Pending Balance'}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Attendance Summary */}
        <div
          onClick={() => onNavigate('attendance')}
          className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 hover:shadow-soft transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Attendance</span>
            <div className="p-2 rounded-xl bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-teal-400 group-hover:scale-110 transition-transform">
              <ClipboardCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {attendanceRate}%
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Verified Biometric Attendance
            </p>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-teal-600 dark:text-teal-400 font-semibold">
            <span>Gate Passes & Log</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Active Complaints */}
        <div
          onClick={() => onNavigate('complaints')}
          className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 hover:shadow-soft transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Active Complaints</span>
            <div className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400 group-hover:scale-110 transition-transform">
              <LifeBuoy className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {activeComplaints.length}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {activeComplaints.length === 0 ? 'No open issues' : 'In Progress / Assigned'}
            </p>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-rose-600 dark:text-rose-400 font-semibold">
            <span>Track Resolution</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>

      {/* Middle Grid: Today's Mess Menu & Active Complaints Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mess Menu Card (2 cols) */}
        <div className="lg:col-span-2 p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <UtensilsCrossed className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Today's Dining Schedule ({todayDay})
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Central Dining Hall • Freshly Prepared Meals
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('mess')}
              className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline"
            >
              Full Weekly Menu →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {/* Breakfast */}
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-850/60 border border-slate-200/80 dark:border-slate-700/60">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-extrabold text-amber-600 dark:text-amber-400">Breakfast</span>
                <span className="text-[10px] text-slate-400">{todayMenu.breakfast.timing}</span>
              </div>
              <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-0.5">
                {todayMenu.breakfast.items.slice(0, 3).map((it, idx) => (
                  <li key={idx} className="truncate">• {it}</li>
                ))}
              </ul>
            </div>

            {/* Lunch */}
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-850/60 border border-slate-200/80 dark:border-slate-700/60">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400">Lunch</span>
                <span className="text-[10px] text-slate-400">{todayMenu.lunch.timing}</span>
              </div>
              <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-0.5">
                {todayMenu.lunch.items.slice(0, 3).map((it, idx) => (
                  <li key={idx} className="truncate">• {it}</li>
                ))}
              </ul>
            </div>

            {/* Evening Snacks */}
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-850/60 border border-slate-200/80 dark:border-slate-700/60">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-extrabold text-teal-600 dark:text-teal-400">Evening Snacks</span>
                <span className="text-[10px] text-slate-400">{todayMenu.snacks.timing}</span>
              </div>
              <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-0.5">
                {todayMenu.snacks.items.slice(0, 2).map((it, idx) => (
                  <li key={idx} className="truncate">• {it}</li>
                ))}
              </ul>
            </div>

            {/* Dinner */}
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-850/60 border border-slate-200/80 dark:border-slate-700/60">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-extrabold text-purple-600 dark:text-purple-400">Dinner</span>
                <span className="text-[10px] text-slate-400">{todayMenu.dinner.timing}</span>
              </div>
              <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-0.5">
                {todayMenu.dinner.items.slice(0, 3).map((it, idx) => (
                  <li key={idx} className="truncate">• {it}</li>
                ))}
              </ul>
              {todayMenu.dinner.specialItem && (
                <div className="mt-1 text-[10px] font-semibold text-purple-600 dark:text-purple-400 truncate">
                  ★ {todayMenu.dinner.specialItem}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Live Complaints Sidebar Card */}
        <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                My Maintenance Tickets
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('complaints')}
                className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline"
              >
                View All
              </button>
            </div>

            {userComplaints.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-400">
                No active complaints filed.
              </div>
            ) : (
              <div className="space-y-2.5">
                {userComplaints.slice(0, 3).map(c => (
                  <div
                    key={c.id}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 text-left"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">
                        {c.referenceNo}
                      </span>
                      <span
                        className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                          c.status === 'resolved'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : c.status === 'in_progress'
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        }`}
                      >
                        {c.status.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-100 line-clamp-1">
                      {c.title}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">
                      Category: {c.category.toUpperCase()} • {c.assignedTo ? `Assigned: ${c.assignedTo}` : 'Awaiting Assignment'}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('complaints')}
            className="w-full py-2.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 hover:border-brand-500 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-brand-600 transition-colors flex items-center justify-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Submit New Ticket</span>
          </button>
        </div>
      </div>

      {/* Announcements and Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Recent Announcements */}
        <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-brand-600" />
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Hostel Announcements
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('announcements')}
              className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline"
            >
              Archive →
            </button>
          </div>

          <div className="space-y-3">
            {announcements.slice(0, 2).map(a => (
              <div
                key={a.id}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold uppercase text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950 px-2 py-0.5 rounded-full">
                    {a.category}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {new Date(a.publishedAt).toLocaleDateString()}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  {a.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                  {a.content}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CalendarCheck className="w-4 h-4 text-purple-600" />
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Upcoming Hostel Events
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('events')}
              className="text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline"
            >
              All Events →
            </button>
          </div>

          <div className="space-y-3">
            {events.slice(0, 2).map(evt => {
              const isRegistered = evt.registeredStudentIds.includes(currentUser?.id || '');
              return (
                <div
                  key={evt.id}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between gap-3"
                >
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold uppercase text-purple-600 dark:text-purple-400">
                      {evt.date} • {evt.category}
                    </span>
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate mt-0.5">
                      {evt.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 truncate">
                      {evt.venue} • {evt.registeredStudentIds.length}/{evt.maxParticipants} registered
                    </p>
                  </div>
                  <div>
                    {isRegistered ? (
                      <span className="px-2.5 py-1 text-[10px] font-extrabold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 rounded-lg flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        Registered
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onNavigate('events')}
                        className="px-2.5 py-1 text-[11px] font-bold bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
                      >
                        Register
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
