import React, { useState } from 'react';
import {
  CalendarCheck,
  Plus,
  MapPin,
  Clock,
  Users,
  CheckCircle2,
  Sparkles,
  Trophy,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useHostel } from '../../context/HostelContext';
import { HostelEvent } from '../../types';

export const EventModule: React.FC = () => {
  const { currentUser, role } = useAuth();
  const { events, registerForEvent, cancelEventRegistration, addEvent } = useHostel();

  const isStaff = role === 'admin' || role === 'warden';

  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [isAddEventOpen, setIsAddEventOpen] = useState(false);
  const [alertMsg, setAlertMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<HostelEvent['category']>('cultural');
  const [date, setDate] = useState('2024-12-10');
  const [time, setTime] = useState('06:00 PM – 09:00 PM');
  const [venue, setVenue] = useState('Amphitheatre');
  const [maxParticipants, setMaxParticipants] = useState(100);

  const filteredEvents = events.filter(e => {
    if (filterCategory !== 'all' && e.category !== filterCategory) return false;
    return true;
  });

  const handleRegister = (eventId: string) => {
    if (!currentUser) return;
    const res = registerForEvent(eventId, currentUser.id);
    setAlertMsg({ type: res.success ? 'success' : 'error', text: res.message });
    setTimeout(() => setAlertMsg(null), 4000);
  };

  const handleCancel = (eventId: string) => {
    if (!currentUser) return;
    cancelEventRegistration(eventId, currentUser.id);
    setAlertMsg({ type: 'success', text: 'Registration cancelled.' });
    setTimeout(() => setAlertMsg(null), 3000);
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    addEvent({
      title,
      description,
      category,
      date,
      time,
      venue,
      organizer: currentUser?.name || 'Campus Student Council',
      maxParticipants: Number(maxParticipants),
      bannerGradient: 'from-blue-600 via-indigo-600 to-cyan-500',
    });

    setIsAddEventOpen(false);
    setTitle('');
    setDescription('');
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Trophy className="w-6 h-6 text-amber-500" />
            <span>Hostel Events, Sports & Cultural Activities</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Inter-hostel sports tournaments, tech hackathons, festive gatherings, and student wellness workshops
          </p>
        </div>

        {isStaff && (
          <button
            type="button"
            onClick={() => setIsAddEventOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 text-white font-bold text-xs shadow-md shadow-purple-500/25 flex items-center gap-1.5 transition-transform active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Organize Event</span>
          </button>
        )}
      </div>

      {/* Alert Banner */}
      {alertMsg && (
        <div
          className={`p-3.5 rounded-2xl text-xs font-semibold flex items-center gap-2 ${
            alertMsg.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{alertMsg.text}</span>
        </div>
      )}

      {/* Filter Category Tabs */}
      <div className="flex flex-wrap gap-2">
        {(['all', 'sports', 'cultural', 'academic', 'workshop'] as const).map(cat => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilterCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold capitalize transition-all ${
              filterCategory === cat
                ? 'bg-purple-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Events Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredEvents.map(evt => {
          const isRegistered = evt.registeredStudentIds.includes(currentUser?.id || '');
          const seatsLeft = Math.max(0, evt.maxParticipants - evt.registeredStudentIds.length);

          return (
            <div
              key={evt.id}
              className="rounded-3xl glass-card border border-slate-200 dark:border-slate-800 overflow-hidden shadow-soft flex flex-col justify-between"
            >
              {/* Event Header Banner with Gradient */}
              <div className={`p-6 bg-gradient-to-r ${evt.bannerGradient} text-white relative`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-sm">
                    {evt.category}
                  </span>
                  <span className="text-xs font-bold text-white/90">
                    {evt.date}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold tracking-tight">
                  {evt.title}
                </h3>
              </div>

              {/* Event Body */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {evt.description}
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-purple-600" />
                      <span>{evt.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-purple-600" />
                      <span>{evt.venue}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-purple-600" />
                      <span>{seatsLeft} seats left ({evt.registeredStudentIds.length}/{evt.maxParticipants})</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>By: {evt.organizer}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  {isRegistered ? (
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-xs font-extrabold flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" />
                        You Are Registered
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCancel(evt.id)}
                        className="text-xs text-rose-500 hover:underline font-semibold"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={seatsLeft === 0}
                      onClick={() => handleRegister(evt.id)}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 disabled:opacity-40 text-white font-bold text-xs shadow-md transition-all active:scale-95"
                    >
                      {seatsLeft > 0 ? 'Register Now (Free Entry)' : 'Event Full'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ORGANIZE EVENT MODAL */}
      {isAddEventOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-lg rounded-3xl glass-card shadow-2xl p-6 border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setIsAddEventOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1">
              Host New Campus Activity
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              Create and list a new event for hostel residents
            </p>

            <form onSubmit={handleCreateEvent} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Event Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="e.g. Inter-Wing Badminton Championships"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    <option value="sports">Sports</option>
                    <option value="cultural">Cultural</option>
                    <option value="academic">Academic / Hackathon</option>
                    <option value="workshop">Wellness / Workshop</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Max Attendees
                  </label>
                  <input
                    type="number"
                    value={maxParticipants}
                    onChange={e => setMaxParticipants(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Event Date
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Event Time
                  </label>
                  <input
                    type="text"
                    required
                    value={time}
                    onChange={e => setTime(e.target.value)}
                    placeholder="06:00 PM – 09:00 PM"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Venue / Location
                </label>
                <input
                  type="text"
                  required
                  value={venue}
                  onChange={e => setVenue(e.target.value)}
                  placeholder="e.g. Central Sports Court / Common Room"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  required
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Details, tournament rules, refreshment arrangements..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 text-white font-bold text-xs shadow-md"
              >
                Publish Event
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
