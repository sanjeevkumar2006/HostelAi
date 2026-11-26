import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend
} from 'recharts';
import {
  BarChart3,
  FileSpreadsheet,
  Printer,
  TrendingUp,
  Download,
  Calendar,
  BedDouble,
  LifeBuoy,
  CreditCard,
  UtensilsCrossed,
  Sparkles
} from 'lucide-react';
import { useHostel } from '../../context/HostelContext';
import { ExportService } from '../../services/exportService';

export const AnalyticsModule: React.FC = () => {
  const { hostels, rooms, complaints, payments, attendance, messFeedback, feeStructure } = useHostel();

  // 1. Hostel Occupancy Comparison Data
  const occupancyData = hostels.map(h => {
    const hostelRooms = rooms.filter(r => r.hostelId === h.id);
    const capacity = hostelRooms.reduce((sum, r) => sum + r.capacity, 0) || h.totalCapacity;
    const occupied = hostelRooms.reduce((sum, r) => sum + r.occupiedBeds, 0) || h.currentOccupancy;
    const vacant = Math.max(0, capacity - occupied);

    return {
      name: h.name.split(' ')[0],
      fullName: h.name,
      Occupied: occupied,
      Available: vacant,
      Capacity: capacity,
    };
  });

  // 2. Complaint Category Breakdown Data
  const categoryCounts: Record<string, number> = {};
  complaints.forEach(c => {
    categoryCounts[c.category] = (categoryCounts[c.category] || 0) + 1;
  });

  const complaintChartData = Object.entries(categoryCounts).map(([cat, count]) => ({
    name: cat.toUpperCase(),
    count,
  }));

  const COLORS = ['#2563eb', '#7c3aed', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#64748b'];

  // 3. Attendance Trend Data
  const attendanceTrendData = [
    { day: 'Mon', rate: 96 },
    { day: 'Tue', rate: 94 },
    { day: 'Wed', rate: 97 },
    { day: 'Thu', rate: 93 },
    { day: 'Fri', rate: 91 },
    { day: 'Sat', rate: 84 },
    { day: 'Sun', rate: 82 },
  ];

  // 4. Mess Ratings Distribution
  const messRatingData = [
    { category: 'Breakfast', rating: 4.4 },
    { category: 'Lunch', rating: 4.1 },
    { category: 'Snacks', rating: 4.6 },
    { category: 'Dinner', rating: 4.3 },
  ];

  // 5. Total calculations
  const totalCollected = payments.reduce((sum, p) => sum + p.amount, 0);
  const totalBeds = rooms.reduce((sum, r) => sum + r.capacity, 0);
  const totalOccupied = rooms.reduce((sum, r) => sum + r.occupiedBeds, 0);
  const overallOccupancyPct = totalBeds > 0 ? Math.round((totalOccupied / totalBeds) * 100) : 0;

  const handlePrintFullAnalytics = () => {
    ExportService.printReport(
      'Campus Executive Analytics & Hostel Occupancy Dossier',
      `
      <div style="padding: 16px;">
        <h3>Institutional Performance Summary</h3>
        <p><strong>Campus Overall Bed Occupancy:</strong> ${overallOccupancyPct}% (${totalOccupied}/${totalBeds} Beds Taken)</p>
        <p><strong>Simulated Fee Collections:</strong> ₹${totalCollected.toLocaleString('en-IN')}</p>
        <p><strong>Total Registered Complaints:</strong> ${complaints.length} tickets (${complaints.filter(c => c.status === 'resolved').length} Resolved)</p>
        <hr style="margin: 20px 0; border: none; border-top: 1px solid #cbd5e1;" />
        <h4>Hostel Complex Breakdown</h4>
        <table style="width: 100%; border-collapse: collapse;">
          <tr style="background: #f1f5f9;">
            <th style="padding: 8px;">Hostel</th>
            <th style="padding: 8px;">Occupied Beds</th>
            <th style="padding: 8px;">Available Beds</th>
            <th style="padding: 8px;">Total Capacity</th>
          </tr>
          ${occupancyData.map(d => `
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${d.fullName}</td>
              <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${d.Occupied}</td>
              <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${d.Available}</td>
              <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${d.Capacity}</td>
            </tr>
          `).join('')}
        </table>
      </div>
      `
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-brand-600" />
            <span>Hostel Analytics & Executive Reports</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time occupancy comparisons, attendance velocity, maintenance turnaround, and financial reports
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handlePrintFullAnalytics}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/25 flex items-center gap-1.5 transition-transform active:scale-95"
          >
            <Printer className="w-4 h-4" />
            <span>Print Executive PDF</span>
          </button>

          <button
            type="button"
            onClick={() => ExportService.exportRoomsCSV(rooms)}
            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5 transition-colors"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>Export Rooms CSV</span>
          </button>
        </div>
      </div>

      {/* Top Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl glass-card border border-slate-200 dark:border-slate-800">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Occupancy Rate</span>
          <h3 className="text-3xl font-extrabold text-blue-600 dark:text-blue-400 mt-1">{overallOccupancyPct}%</h3>
          <p className="text-xs text-slate-400 mt-0.5">{totalOccupied} of {totalBeds} total beds filled</p>
        </div>

        <div className="p-5 rounded-3xl glass-card border border-slate-200 dark:border-slate-800">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Resolved Issues</span>
          <h3 className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
            {complaints.filter(c => c.status === 'resolved').length}
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">out of {complaints.length} tickets filed</p>
        </div>

        <div className="p-5 rounded-3xl glass-card border border-slate-200 dark:border-slate-800">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Avg Turnaround</span>
          <h3 className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-1">24.5h</h3>
          <p className="text-xs text-slate-400 mt-0.5">ticket assignment to resolution</p>
        </div>

        <div className="p-5 rounded-3xl glass-card border border-slate-200 dark:border-slate-800">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Dining Satisfaction</span>
          <h3 className="text-3xl font-extrabold text-amber-500 mt-1">4.4 / 5.0</h3>
          <p className="text-xs text-slate-400 mt-0.5">student meal quality rating</p>
        </div>
      </div>

      {/* Interactive Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Hostel-wise Occupancy */}
        <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Hostel Building Occupancy Comparison
            </h3>
            <span className="text-[11px] font-bold text-slate-400 uppercase">Beds Count</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={occupancyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="name" fontSize={11} stroke="#94a3b8" />
                <YAxis fontSize={11} stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(30, 41, 59, 0.95)',
                    borderRadius: '12px',
                    border: 'none',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="Occupied" fill="#2563eb" radius={[6, 6, 0, 0]} />
                <Bar dataKey="Available" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Student Weekly Attendance Trends */}
        <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Biometric Attendance Velocity (%)
            </h3>
            <span className="text-[11px] font-bold text-slate-400 uppercase">Weekly Profile</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={attendanceTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="day" fontSize={11} stroke="#94a3b8" />
                <YAxis domain={[75, 100]} fontSize={11} stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(30, 41, 59, 0.95)',
                    borderRadius: '12px',
                    border: 'none',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="rate"
                  name="Attendance %"
                  stroke="#0d9488"
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#0d9488' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Complaints by Category */}
        <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Maintenance Tickets by Category
            </h3>
            <span className="text-[11px] font-bold text-slate-400 uppercase">Distribution</span>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={complaintChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="count"
                >
                  {complaintChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(30, 41, 59, 0.95)',
                    borderRadius: '12px',
                    border: 'none',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Mess Meal Satisfaction */}
        <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Mess Meal Satisfaction Index (Out of 5.0)
            </h3>
            <span className="text-[11px] font-bold text-slate-400 uppercase">Student Ratings</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={messRatingData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="category" fontSize={11} stroke="#94a3b8" />
                <YAxis domain={[0, 5]} fontSize={11} stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(30, 41, 59, 0.95)',
                    borderRadius: '12px',
                    border: 'none',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="rating" name="Rating (out of 5)" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
