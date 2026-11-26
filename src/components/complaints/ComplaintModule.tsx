import React, { useState } from 'react';
import {
  LifeBuoy,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  FileText,
  User,
  Wrench,
  Camera,
  X,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useHostel } from '../../context/HostelContext';
import { Complaint, ComplaintCategory, ComplaintPriority, ComplaintStatus } from '../../types';

export const ComplaintModule: React.FC = () => {
  const { currentUser, role } = useAuth();
  const {
    complaints,
    addComplaint,
    updateComplaintStatus,
  } = useHostel();

  // Filters
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // New Complaint Modal
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ComplaintCategory>('wifi');
  const [priority, setPriority] = useState<ComplaintPriority>('medium');
  const [photoUrl, setPhotoUrl] = useState('');

  // Detail / Resolution Modal
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [resolutionNotes, setResolutionNotes] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [newStatus, setNewStatus] = useState<ComplaintStatus>('in_progress');

  const isStaff = role === 'admin' || role === 'warden';

  // Filter complaints: students see their own, staff see all or hostel-specific
  const displayedComplaints = complaints.filter(c => {
    if (!isStaff && c.studentId !== currentUser?.id) return false;
    if (filterCategory !== 'all' && c.category !== filterCategory) return false;
    if (filterStatus !== 'all' && c.status !== filterStatus) return false;
    if (filterPriority !== 'all' && c.priority !== filterPriority) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        c.title.toLowerCase().includes(q) ||
        c.referenceNo.toLowerCase().includes(q) ||
        c.studentName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleCreateComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    addComplaint({
      title,
      description,
      category,
      priority,
      studentId: currentUser.id,
      studentName: currentUser.name,
      roomNumber: currentUser.roomNumber || 'B-204',
      hostelId: currentUser.hostelId || 'h-1',
      hostelName: currentUser.hostelName || 'Aryabhatta Boys Residence',
      photoUrl: photoUrl || undefined,
    });

    setIsNewModalOpen(false);
    setTitle('');
    setDescription('');
    setPhotoUrl('');
  };

  const handleUpdateStatus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedComplaint) return;

    updateComplaintStatus(
      selectedComplaint.id,
      newStatus,
      resolutionNotes || undefined,
      assignedTo || undefined
    );

    setSelectedComplaint(null);
    setResolutionNotes('');
  };

  const statusBadges: Record<ComplaintStatus, { bg: string; text: string; icon: React.ComponentType<{ className?: string }> }> = {
    submitted: { bg: 'bg-amber-100 dark:bg-amber-950/80', text: 'text-amber-800 dark:text-amber-300', icon: Clock },
    assigned: { bg: 'bg-indigo-100 dark:bg-indigo-950/80', text: 'text-indigo-800 dark:text-indigo-300', icon: User },
    in_progress: { bg: 'bg-blue-100 dark:bg-blue-950/80', text: 'text-blue-800 dark:text-blue-300', icon: Wrench },
    resolved: { bg: 'bg-emerald-100 dark:bg-emerald-950/80', text: 'text-emerald-800 dark:text-emerald-300', icon: CheckCircle2 },
    rejected: { bg: 'bg-rose-100 dark:bg-rose-950/80', text: 'text-rose-800 dark:text-rose-300', icon: XCircle },
  };

  const priorityColors: Record<ComplaintPriority, string> = {
    low: 'text-slate-500 bg-slate-100 dark:bg-slate-800',
    medium: 'text-blue-600 bg-blue-100 dark:bg-blue-950',
    high: 'text-amber-600 bg-amber-100 dark:bg-amber-950',
    urgent: 'text-rose-600 bg-rose-100 dark:bg-rose-950 animate-pulse font-extrabold',
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <LifeBuoy className="w-6 h-6 text-brand-600" />
            <span>Complaint & Maintenance Management</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {isStaff
              ? 'Review campus tickets, dispatch technicians, and log resolutions'
              : 'Submit issues and track live turnaround progress step-by-step'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsNewModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs shadow-md shadow-blue-500/25 flex items-center gap-1.5 transition-transform active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>New Complaint Ticket</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
            Category
          </label>
          <select
            value={filterCategory}
            onChange={e => setFilterCategory(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
          >
            <option value="all">All Categories</option>
            <option value="electricity">Electricity</option>
            <option value="water">Water Supply</option>
            <option value="wifi">Wi-Fi & Internet</option>
            <option value="cleaning">Cleaning</option>
            <option value="plumbing">Plumbing</option>
            <option value="maintenance">Room Maintenance</option>
            <option value="food">Food Quality</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
            Status
          </label>
          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
          >
            <option value="all">All Statuses</option>
            <option value="submitted">Submitted</option>
            <option value="assigned">Assigned</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
            Priority
          </label>
          <select
            value={filterPriority}
            onChange={e => setFilterPriority(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
          >
            <option value="all">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
            Search
          </label>
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Ref # or keyword..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
            />
          </div>
        </div>
      </div>

      {/* Complaints List Cards */}
      <div className="space-y-3">
        {displayedComplaints.length === 0 ? (
          <div className="py-16 text-center rounded-3xl glass-card border border-slate-200 dark:border-slate-800 text-slate-400 text-xs">
            No complaints found matching current filters.
          </div>
        ) : (
          displayedComplaints.map(comp => {
            const badge = statusBadges[comp.status];
            const StatusIcon = badge.icon;

            return (
              <div
                key={comp.id}
                onClick={() => {
                  setSelectedComplaint(comp);
                  setNewStatus(comp.status);
                  setAssignedTo(comp.assignedTo || '');
                  setResolutionNotes(comp.resolutionNotes || '');
                }}
                className="p-5 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 hover:shadow-soft transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 group"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="text-[11px] font-mono font-bold text-brand-600 dark:text-brand-400">
                      #{comp.referenceNo}
                    </span>
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${priorityColors[comp.priority]}`}>
                      {comp.priority}
                    </span>
                    <span className="text-[10px] font-semibold uppercase text-slate-400 px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                      {comp.category}
                    </span>
                    <span className="text-xs text-slate-400">
                      • {new Date(comp.submittedAt).toLocaleDateString()}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1 group-hover:text-brand-600 transition-colors">
                    {comp.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                    {comp.description}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-slate-400 font-medium">
                    <span>Student: <strong className="text-slate-700 dark:text-slate-200">{comp.studentName}</strong> (Room {comp.roomNumber})</span>
                    {comp.assignedTo && (
                      <span>Assigned: <strong className="text-indigo-600 dark:text-indigo-400">{comp.assignedTo}</strong></span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 md:flex-col md:items-end justify-between">
                  <div className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 ${badge.bg} ${badge.text}`}>
                    <StatusIcon className="w-3.5 h-3.5" />
                    <span className="capitalize">{comp.status.replace('_', ' ')}</span>
                  </div>

                  <span className="text-xs font-bold text-brand-600 dark:text-brand-400 group-hover:underline">
                    View Details →
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* NEW COMPLAINT MODAL */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-lg rounded-3xl glass-card shadow-2xl p-6 border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setIsNewModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1">
              Submit Maintenance Request
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              Our facilities team tracks every issue to quick resolution.
            </p>

            <form onSubmit={handleCreateComplaint} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Issue Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="e.g. Wi-Fi router packet loss / bathroom tap leaking"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as ComplaintCategory)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    <option value="electricity">Electricity</option>
                    <option value="water">Water Supply</option>
                    <option value="wifi">Wi-Fi & Network</option>
                    <option value="cleaning">Cleaning</option>
                    <option value="plumbing">Plumbing</option>
                    <option value="maintenance">Room Maintenance</option>
                    <option value="food">Food Quality</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Priority
                  </label>
                  <select
                    value={priority}
                    onChange={e => setPriority(e.target.value as ComplaintPriority)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Detailed Description
                </label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Describe the issue, exact location or when it started..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Optional Photo URL Attachment (Simulated)
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={photoUrl}
                    onChange={e => setPhotoUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setPhotoUrl('https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=400&q=80')
                    }
                    className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>Demo Photo</span>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/25"
              >
                Log Ticket & Generate Reference ID
              </button>
            </form>
          </div>
        </div>
      )}

      {/* COMPLAINT DETAILS & WARDEN ACTION MODAL */}
      {selectedComplaint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-lg rounded-3xl glass-card shadow-2xl p-6 border border-slate-200 dark:border-slate-700 max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setSelectedComplaint(null)}
              className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-4">
              <span className="text-[11px] font-mono font-bold text-brand-600 dark:text-brand-400">
                Ticket #{selectedComplaint.referenceNo}
              </span>
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
                {selectedComplaint.title}
              </h3>
              <p className="text-xs text-slate-400">
                Submitted by {selectedComplaint.studentName} (Room {selectedComplaint.roomNumber}) on{' '}
                {new Date(selectedComplaint.submittedAt).toLocaleString()}
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                <span className="text-slate-400 text-[10px] uppercase font-bold block mb-1">
                  Description
                </span>
                <p className="text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed">
                  {selectedComplaint.description}
                </p>
              </div>

              {selectedComplaint.photoUrl && (
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold block mb-1">
                    Photo Attachment
                  </span>
                  <img
                    src={selectedComplaint.photoUrl}
                    alt="Ticket attachment"
                    className="w-full h-44 object-cover rounded-2xl border border-slate-200 dark:border-slate-700"
                  />
                </div>
              )}

              {/* Resolution Notes History */}
              {selectedComplaint.resolutionNotes && (
                <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
                  <span className="text-emerald-700 dark:text-emerald-300 text-[10px] uppercase font-bold block mb-1">
                    Resolution & Technician Log
                  </span>
                  <p className="text-slate-700 dark:text-slate-300">
                    {selectedComplaint.resolutionNotes}
                  </p>
                </div>
              )}

              {/* Warden / Admin Actions Form */}
              {isStaff ? (
                <form onSubmit={handleUpdateStatus} className="pt-3 border-t border-slate-200 dark:border-slate-700 space-y-3">
                  <h4 className="font-extrabold text-slate-900 dark:text-white">
                    Update Ticket Status & Assign Team
                  </h4>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        New Status
                      </label>
                      <select
                        value={newStatus}
                        onChange={e => setNewStatus(e.target.value as ComplaintStatus)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                      >
                        <option value="submitted">Submitted</option>
                        <option value="assigned">Assigned</option>
                        <option value="in_progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Assigned Technician / Desk
                      </label>
                      <input
                        type="text"
                        value={assignedTo}
                        onChange={e => setAssignedTo(e.target.value)}
                        placeholder="e.g. IT Team / Electrician Ramesh"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">
                      Resolution Notes / Progress Update
                    </label>
                    <textarea
                      rows={2}
                      value={resolutionNotes}
                      onChange={e => setResolutionNotes(e.target.value)}
                      placeholder="Add technician inspection notes or fix confirmation..."
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-xs shadow-md"
                  >
                    Save Status Update
                  </button>
                </form>
              ) : (
                <div className="text-center pt-2">
                  <span className="text-[11px] text-slate-400">
                    Hostel Administration has been notified. You will receive updates automatically.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
