import React, { useState } from 'react';
import {
  Users,
  Search,
  BedDouble,
  Mail,
  Phone,
  Shield,
  UserCheck,
  Building2,
  Filter
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useHostel } from '../../context/HostelContext';
import { UserRole } from '../../types';

interface StudentDirectoryProps {
  viewRoleFilter?: UserRole;
}

export const StudentDirectory: React.FC<StudentDirectoryProps> = ({ viewRoleFilter = 'student' }) => {
  const { users } = useAuth();
  const { hostels, rooms } = useHostel();

  const [search, setSearch] = useState('');
  const [selectedHostel, setSelectedHostel] = useState('all');

  const filteredUsers = users.filter(u => {
    if (viewRoleFilter && u.role !== viewRoleFilter) return false;
    if (selectedHostel !== 'all' && u.hostelId !== selectedHostel) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (u.studentId && u.studentId.toLowerCase().includes(q)) ||
        (u.roomNumber && u.roomNumber.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Users className="w-6 h-6 text-brand-600" />
            <span>
              {viewRoleFilter === 'warden' ? 'Warden Officer Roster' : 'Resident Students Directory'}
            </span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Institutional directory of enrolled residents, room numbers, emergency guardians, and departments
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2 relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by student name, ID number, room or email..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
          />
        </div>

        <div>
          <select
            value={selectedHostel}
            onChange={e => setSelectedHostel(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
          >
            <option value="all">All Hostels ({hostels.length})</option>
            {hostels.map(h => (
              <option key={h.id} value={h.id}>{h.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Directory Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredUsers.map(u => (
          <div
            key={u.id}
            className="p-5 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 hover:shadow-soft transition-all space-y-3"
          >
            <div className="flex items-center gap-3">
              <img
                src={u.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80'}
                alt={u.name}
                className="w-12 h-12 rounded-2xl object-cover ring-2 ring-brand-500/20"
              />
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                  {u.name}
                </h3>
                <span className="text-[10px] uppercase font-mono font-bold text-brand-600 dark:text-brand-400 block truncate">
                  {u.studentId || u.role.toUpperCase()}
                </span>
                <span className="text-[11px] text-slate-400 truncate block">
                  {u.email}
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs space-y-1 text-slate-600 dark:text-slate-300">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Hostel & Room:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {u.roomNumber ? `Room ${u.roomNumber}` : 'Unassigned'}
                </span>
              </div>
              {u.department && (
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Department:</span>
                  <span className="truncate max-w-[150px]">{u.department}</span>
                </div>
              )}
              {u.phone && (
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Phone:</span>
                  <span className="font-mono text-[11px]">{u.phone}</span>
                </div>
              )}
              {u.emergencyContact && (
                <div className="flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-800/60 text-[11px]">
                  <span className="text-slate-400">Guardian:</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    {u.emergencyContact.name} ({u.emergencyContact.relationship})
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
