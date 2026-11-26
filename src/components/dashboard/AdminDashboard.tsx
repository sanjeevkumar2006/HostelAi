import React from 'react';
import {
  Building2,
  Users,
  ShieldCheck,
  BedDouble,
  LifeBuoy,
  CreditCard,
  ClipboardCheck,
  BarChart3,
  ArrowRight,
  Plus,
  TrendingUp,
  FileSpreadsheet,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useHostel } from '../../context/HostelContext';

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigate }) => {
  const { currentUser } = useAuth();
  const {
    hostels,
    rooms,
    complaints,
    payments,
    feeStructure,
    attendance,
  } = useHostel();

  const totalHostels = hostels.length;
  const totalRooms = rooms.length;
  const totalCapacity = rooms.reduce((sum, r) => sum + r.capacity, 0);
  const totalOccupiedBeds = rooms.reduce((sum, r) => sum + r.occupiedBeds, 0);
  const occupancyPercentage = totalCapacity > 0 ? Math.round((totalOccupiedBeds / totalCapacity) * 100) : 0;

  const totalPendingComplaints = complaints.filter(
    c => c.status === 'submitted' || c.status === 'assigned'
  ).length;

  const totalCollectedFees = payments
    .filter(p => p.status === 'success')
    .reduce((sum, p) => sum + p.amount, 0);

  const totalAttendanceRecords = attendance.length;
  const presentRecords = attendance.filter(a => a.status === 'present').length;
  const attendanceRate = totalAttendanceRecords > 0
    ? Math.round((presentRecords / totalAttendanceRecords) * 100)
    : 94;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-800 via-indigo-800 to-blue-700 text-white p-6 sm:p-8 shadow-soft-lg">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-white text-xs font-bold mb-3 backdrop-blur-sm">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Campus Central Administration</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              HostelAI Institutional Command Center
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-purple-100 font-normal">
              Logged in as {currentUser?.name} • Overseeing {totalHostels} Hostels, {totalRooms} Rooms, and {totalOccupiedBeds} Registered Students
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('analytics')}
              className="px-4 py-2.5 rounded-xl bg-white text-purple-800 font-bold text-xs shadow-md hover:bg-purple-50 transition-all hover:scale-105 flex items-center gap-2"
            >
              <BarChart3 className="w-4 h-4 text-purple-700" />
              <span>Campus Analytics</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('reports')}
              className="px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs backdrop-blur-sm transition-all flex items-center gap-2"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Export Dossiers</span>
            </button>
          </div>
        </div>
      </div>

      {/* Primary KPI Grid (8 Key University Indicators) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Hostels */}
        <div
          onClick={() => onNavigate('hostels')}
          className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 hover:shadow-soft transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Total Hostels</span>
            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
              <Building2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {totalHostels} Complexes
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Boys, Girls & Co-Ed Residences
            </p>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-purple-600 font-semibold">
            <span>Manage Hostels</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Total Rooms & Occupancy */}
        <div
          onClick={() => onNavigate('rooms')}
          className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 hover:shadow-soft transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Campus Occupancy</span>
            <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
              <BedDouble className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {occupancyPercentage}%
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {totalOccupiedBeds} beds taken / {totalCapacity} total
            </p>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-blue-600 font-semibold">
            <span>Room Allocation Matrix</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Fee Collection Statistics */}
        <div
          onClick={() => onNavigate('fees')}
          className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 hover:shadow-soft transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Total Fees Collected</span>
            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
              ₹{(totalCollectedFees / 1000).toFixed(1)}k
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Simulated Collection Ledger
            </p>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-emerald-600 font-semibold">
            <span>Finance & Fee Structure</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Pending Maintenance Tickets */}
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
              {totalPendingComplaints} Open
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Average resolution: 24.5 hrs
            </p>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-rose-600 font-semibold">
            <span>Complaint Operations</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>

      {/* Hostels Management Overview Table */}
      <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Campus Hostels & Residential Halls Overview
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Real-time capacity, designated warden officers, and curfew configurations
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('hostels')}
            className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline"
          >
            Manage Hostels →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="pb-3 font-bold">Hostel Name</th>
                <th className="pb-3 font-bold">Category</th>
                <th className="pb-3 font-bold">Warden In-Charge</th>
                <th className="pb-3 font-bold">Capacity & Occupancy</th>
                <th className="pb-3 font-bold">Curfew</th>
                <th className="pb-3 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {hostels.map(h => {
                const hostelRooms = rooms.filter(r => r.hostelId === h.id);
                const cap = hostelRooms.reduce((sum, r) => sum + r.capacity, 0) || h.totalCapacity;
                const occ = hostelRooms.reduce((sum, r) => sum + r.occupiedBeds, 0) || h.currentOccupancy;
                const pct = cap > 0 ? Math.round((occ / cap) * 100) : 0;

                return (
                  <tr key={h.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                    <td className="py-3 font-bold text-slate-900 dark:text-white">
                      {h.name}
                      <span className="block text-[10px] text-slate-400 font-normal">
                        Code: {h.code} • {h.address}
                      </span>
                    </td>
                    <td className="py-3 capitalize">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        {h.gender}
                      </span>
                    </td>
                    <td className="py-3 text-slate-700 dark:text-slate-300">
                      <span className="font-semibold">{h.wardenName}</span>
                      <span className="block text-[10px] text-slate-400">{h.wardenPhone}</span>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-800 dark:text-slate-200">{occ} / {cap}</span>
                        <span className="text-[10px] text-slate-400">({pct}%)</span>
                      </div>
                      <div className="w-28 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mt-1">
                        <div
                          className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full"
                          style={{ width: `${Math.min(100, pct)}%` }}
                        />
                      </div>
                    </td>
                    <td className="py-3 font-semibold text-slate-700 dark:text-slate-300">
                      {h.curfewTime}
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() => onNavigate('rooms')}
                        className="px-2.5 py-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/60 rounded-lg transition-colors"
                      >
                        Inspect Rooms
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
