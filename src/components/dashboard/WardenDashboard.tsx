import React from 'react';
import {
  Users,
  BedDouble,
  LifeBuoy,
  ClipboardCheck,
  CreditCard,
  Megaphone,
  CheckCircle2,
  Clock,
  ArrowRight,
  Plus,
  Shield,
  FileSpreadsheet,
  AlertTriangle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useHostel } from '../../context/HostelContext';

interface WardenDashboardProps {
  onNavigate: (page: string) => void;
}

export const WardenDashboard: React.FC<WardenDashboardProps> = ({ onNavigate }) => {
  const { currentUser } = useAuth();
  const {
    hostels,
    rooms,
    complaints,
    attendance,
    announcements,
    updateComplaintStatus,
  } = useHostel();

  // Find warden's assigned hostel or default
  const hostel = hostels.find(h => h.id === currentUser?.assignedHostelId) || hostels[0];
  const hostelRooms = rooms.filter(r => r.hostelId === hostel.id);

  const totalRooms = hostelRooms.length;
  const occupiedRooms = hostelRooms.filter(r => r.status === 'occupied').length;
  const availableRooms = hostelRooms.filter(r => r.status === 'available').length;
  const maintenanceRooms = hostelRooms.filter(r => r.status === 'maintenance').length;
  const partialRooms = hostelRooms.filter(r => r.status === 'partially_occupied').length;

  const totalCapacity = hostelRooms.reduce((sum, r) => sum + r.capacity, 0);
  const occupiedBeds = hostelRooms.reduce((sum, r) => sum + r.occupiedBeds, 0);
  const occupancyPercentage = totalCapacity > 0 ? Math.round((occupiedBeds / totalCapacity) * 100) : 0;

  // Complaints
  const hostelComplaints = complaints.filter(c => c.hostelId === hostel.id || !c.hostelId);
  const pendingComplaints = hostelComplaints.filter(c => c.status === 'submitted' || c.status === 'assigned');
  const inProgressComplaints = hostelComplaints.filter(c => c.status === 'in_progress');
  const resolvedCount = hostelComplaints.filter(c => c.status === 'resolved').length;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-blue-700 to-teal-600 text-white p-6 sm:p-8 shadow-soft-lg">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-white text-xs font-bold mb-3 backdrop-blur-sm">
              <Shield className="w-3.5 h-3.5" />
              <span>Hostel Warden Administration</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Warden Portal — {hostel.name}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-blue-100 font-normal">
              Managing {occupiedBeds} resident students across {totalRooms} rooms • Curfew: {hostel.curfewTime}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('rooms')}
              className="px-4 py-2.5 rounded-xl bg-white text-indigo-700 font-bold text-xs shadow-md hover:bg-indigo-50 transition-all hover:scale-105 flex items-center gap-2"
            >
              <BedDouble className="w-4 h-4 text-indigo-600" />
              <span>Room Allocation Matrix</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('announcements')}
              className="px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs backdrop-blur-sm transition-all flex items-center gap-2"
            >
              <Megaphone className="w-4 h-4" />
              <span>Broadcast Notice</span>
            </button>
          </div>
        </div>
      </div>

      {/* Primary KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Students & Occupancy */}
        <div
          onClick={() => onNavigate('students')}
          className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 hover:shadow-soft transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Total Residents</span>
            <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {occupiedBeds} Students
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {occupancyPercentage}% Total Bed Capacity ({occupiedBeds}/{totalCapacity})
            </p>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-blue-600 font-semibold">
            <span>Manage Students Directory</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Room Inventory */}
        <div
          onClick={() => onNavigate('rooms')}
          className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 hover:shadow-soft transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Room Status</span>
            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
              <BedDouble className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {availableRooms} Available
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {occupiedRooms} full • {partialRooms} partial • {maintenanceRooms} repairs
            </p>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-emerald-600 font-semibold">
            <span>Open Room Grid</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Pending Complaints */}
        <div
          onClick={() => onNavigate('complaints')}
          className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 hover:shadow-soft transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Pending Complaints</span>
            <div className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400 group-hover:scale-110 transition-transform">
              <LifeBuoy className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-extrabold text-rose-600 dark:text-rose-400">
              {pendingComplaints.length} Action Needed
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {inProgressComplaints.length} currently in progress • {resolvedCount} resolved
            </p>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-rose-600 font-semibold">
            <span>Resolve & Assign</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Reports & Compliance */}
        <div
          onClick={() => onNavigate('reports')}
          className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 hover:shadow-soft transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Hostel Compliance</span>
            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
              <FileSpreadsheet className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Reports Ready
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Export CSV & Printable PDF Dossier
            </p>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-purple-600 font-semibold">
            <span>Export Reports</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>

      {/* Middle Section: Urgent Action Queue & Quick Allocation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Complaints Requiring Immediate Warden Attention */}
        <div className="lg:col-span-2 p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-500" />
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Urgent Action Queue ({pendingComplaints.length} tickets pending)
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('complaints')}
              className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline"
            >
              Open Full Ticket Manager →
            </button>
          </div>

          <div className="space-y-3">
            {pendingComplaints.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-400">
                All complaints in {hostel.name} are assigned or resolved!
              </div>
            ) : (
              pendingComplaints.slice(0, 3).map(c => (
                <div
                  key={c.id}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                        {c.priority} Priority
                      </span>
                      <span className="text-xs text-slate-400 font-semibold">
                        Room {c.roomNumber} • {c.studentName}
                      </span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                      {c.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                      {c.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateComplaintStatus(
                          c.id,
                          'in_progress',
                          'Warden assigned maintenance crew.',
                          'Hostel Engineering Desk'
                        )
                      }
                      className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-colors"
                    >
                      Assign Desk
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateComplaintStatus(
                          c.id,
                          'resolved',
                          'Inspected & confirmed resolved by Warden.'
                        )
                      }
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-colors"
                    >
                      Resolve
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Room Occupancy Summary */}
        <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Room Matrix Snapshot
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('rooms')}
              className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline"
            >
              Grid View →
            </button>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
              <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300">Available Rooms</span>
              <span className="text-sm font-extrabold text-emerald-800 dark:text-emerald-300">{availableRooms}</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800">
              <span className="text-xs font-bold text-blue-800 dark:text-blue-300">Fully Occupied</span>
              <span className="text-sm font-extrabold text-blue-800 dark:text-blue-300">{occupiedRooms}</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
              <span className="text-xs font-bold text-amber-800 dark:text-amber-300">Partially Occupied</span>
              <span className="text-sm font-extrabold text-amber-800 dark:text-amber-300">{partialRooms}</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800">
              <span className="text-xs font-bold text-rose-800 dark:text-rose-300">Maintenance</span>
              <span className="text-sm font-extrabold text-rose-800 dark:text-rose-300">{maintenanceRooms}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('rooms')}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs shadow-md shadow-blue-500/25 transition-all flex items-center justify-center gap-1.5"
          >
            <BedDouble className="w-4 h-4" />
            <span>Manage All Allocations</span>
          </button>
        </div>
      </div>
    </div>
  );
};
