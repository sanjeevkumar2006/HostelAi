import React, { useState } from 'react';
import {
  Megaphone,
  Plus,
  Filter,
  Calendar,
  AlertTriangle,
  Info,
  Sparkles,
  Trash2,
  X,
  Building
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useHostel } from '../../context/HostelContext';
import { Announcement } from '../../types';

export const AnnouncementModule: React.FC = () => {
  const { currentUser, role } = useAuth();
  const { announcements, hostels, addAnnouncement, deleteAnnouncement } = useHostel();

  const isStaff = role === 'admin' || role === 'warden';

  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<Announcement['category']>('general');
  const [priority, setPriority] = useState<Announcement['priority']>('normal');
  const [targetHostelId, setTargetHostelId] = useState('all');

  const filteredAnnouncements = announcements.filter(a => {
    if (filterCategory !== 'all' && a.category !== filterCategory) return false;
    return true;
  });

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    const hostelObj = hostels.find(h => h.id === targetHostelId);

    addAnnouncement({
      title,
      content,
      category,
      priority,
      publishedBy: currentUser.name,
      authorRole: role === 'warden' ? 'Hostel Warden' : 'Campus Administration',
      targetHostelId,
      targetHostelName: targetHostelId === 'all' ? 'All Hostels' : hostelObj?.name,
    });

    setIsPublishModalOpen(false);
    setTitle('');
    setContent('');
  };

  const categoryPills: Record<Announcement['category'], string> = {
    general: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300',
    holiday: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300',
    maintenance: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
    mess: 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300',
    urgent: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 animate-pulse font-extrabold',
    event: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300',
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Megaphone className="w-6 h-6 text-brand-600" />
            <span>Campus & Hostel Official Announcements</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Important notices, holiday vacation guidelines, maintenance schedules, and mess updates
          </p>
        </div>

        {isStaff && (
          <button
            type="button"
            onClick={() => setIsPublishModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/25 flex items-center gap-1.5 transition-transform active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Publish New Notice</span>
          </button>
        )}
      </div>

      {/* Category Filter Chips */}
      <div className="flex flex-wrap gap-2">
        {(['all', 'general', 'holiday', 'maintenance', 'mess', 'urgent', 'event'] as const).map(cat => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilterCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold capitalize transition-all ${
              filterCategory === cat
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Announcements Feed Cards */}
      <div className="space-y-4">
        {filteredAnnouncements.map(ann => (
          <div
            key={ann.id}
            className={`p-6 rounded-3xl glass-card border transition-all ${
              ann.priority === 'critical'
                ? 'border-rose-400/80 dark:border-rose-800 bg-rose-50/30 dark:bg-rose-950/20'
                : 'border-slate-200 dark:border-slate-800'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${categoryPills[ann.category]}`}>
                    {ann.category}
                  </span>
                  {ann.priority === 'critical' && (
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-rose-600 text-white flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" />
                      Critical
                    </span>
                  )}
                  {ann.targetHostelName && (
                    <span className="text-xs text-slate-400">
                      • Target: {ann.targetHostelName}
                    </span>
                  )}
                  <span className="text-xs text-slate-400">
                    • {new Date(ann.publishedAt).toLocaleDateString()}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {ann.title}
                </h3>

                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                  {ann.content}
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                  <span>
                    Published by <strong className="text-slate-700 dark:text-slate-300">{ann.publishedBy}</strong> ({ann.authorRole})
                  </span>

                  {isStaff && (
                    <button
                      type="button"
                      onClick={() => deleteAnnouncement(ann.id)}
                      className="text-rose-500 hover:text-rose-700 flex items-center gap-1 font-semibold"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* PUBLISH NOTICE MODAL */}
      {isPublishModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-lg rounded-3xl glass-card shadow-2xl p-6 border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setIsPublishModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1">
              Publish Institutional Notice
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              Dispatched instantly to student dashboards and notifications
            </p>

            <form onSubmit={handlePublish} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Notice Headline
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="e.g. Winter Break Protocol & Key Handover"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    <option value="general">General</option>
                    <option value="holiday">Holiday</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="mess">Mess Update</option>
                    <option value="urgent">Urgent</option>
                    <option value="event">Event</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Priority
                  </label>
                  <select
                    value={priority}
                    onChange={e => setPriority(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    <option value="normal">Normal</option>
                    <option value="important">Important</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Audience
                  </label>
                  <select
                    value={targetHostelId}
                    onChange={e => setTargetHostelId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    <option value="all">All Hostels</option>
                    {hostels.map(h => (
                      <option key={h.id} value={h.id}>{h.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Announcement Body Content
                </label>
                <textarea
                  required
                  rows={4}
                  value={content}
                  onChange={e => setContent(e.target.value)}
                  placeholder="Enter complete notice text, guidelines and schedules..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/25"
              >
                Broadcast Notice Now
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
