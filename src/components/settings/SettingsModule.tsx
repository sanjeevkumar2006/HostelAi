import React, { useState } from 'react';
import {
  Settings,
  Moon,
  Sun,
  Bell,
  Building,
  RotateCcw,
  CheckCircle2,
  Shield,
  KeyRound,
  Database
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useHostel } from '../../context/HostelContext';

export const SettingsModule: React.FC = () => {
  const { theme, toggleTheme, setTheme } = useTheme();
  const { currentUser, role } = useAuth();
  const { resetAllData } = useHostel();

  const [emailNotifs, setEmailNotifs] = useState(true);
  const [complaintNotifs, setComplaintNotifs] = useState(true);
  const [messReminders, setMessReminders] = useState(true);
  const [curfewAlerts, setCurfewAlerts] = useState(true);

  const [resetConfirm, setResetConfirm] = useState(false);
  const [savedAlert, setSavedAlert] = useState(false);

  const handleResetData = () => {
    resetAllData();
    setResetConfirm(false);
    setSavedAlert(true);
    setTimeout(() => setSavedAlert(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          <Settings className="w-6 h-6 text-brand-600" />
          <span>System Settings & Preferences</span>
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Customize UI theme mode, notifications, security credentials, and demo persistence data
        </p>
      </div>

      {savedAlert && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 text-emerald-800 text-xs font-semibold flex items-center gap-2 border border-emerald-200">
          <CheckCircle2 className="w-4 h-4" />
          <span>Database reset to initial clean seed state! All records restored.</span>
        </div>
      )}

      {/* Theme Settings Card */}
      <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4">
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          {theme === 'dark' ? <Moon className="w-4 h-4 text-brand-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
          <span>Interface Theme</span>
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Select between modern daylight brightness or high-contrast midnight dark mode.
        </p>

        <div className="grid grid-cols-2 gap-3 max-w-sm">
          <button
            type="button"
            onClick={() => setTheme('light')}
            className={`p-4 rounded-2xl border flex flex-col items-center gap-2 font-bold text-xs transition-all ${
              theme === 'light'
                ? 'border-brand-600 bg-brand-50 text-brand-700 ring-2 ring-brand-500/20 shadow-sm'
                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
            }`}
          >
            <Sun className="w-5 h-5 text-amber-500" />
            <span>Light Daylight</span>
          </button>

          <button
            type="button"
            onClick={() => setTheme('dark')}
            className={`p-4 rounded-2xl border flex flex-col items-center gap-2 font-bold text-xs transition-all ${
              theme === 'dark'
                ? 'border-brand-600 bg-slate-800 text-white ring-2 ring-brand-500/20 shadow-sm'
                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
            }`}
          >
            <Moon className="w-5 h-5 text-blue-400" />
            <span>Midnight Dark</span>
          </button>
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4">
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Bell className="w-4 h-4 text-brand-600" />
          <span>Notification & Alert Channels</span>
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Configure real-time in-app prompts and simulated alerts.
        </p>

        <div className="space-y-3 max-w-lg">
          <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 cursor-pointer">
            <div>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
                Complaint Status Transitions
              </span>
              <span className="text-[11px] text-slate-400 block">
                Notify when technician is assigned or ticket is resolved
              </span>
            </div>
            <input
              type="checkbox"
              checked={complaintNotifs}
              onChange={e => setComplaintNotifs(e.target.checked)}
              className="w-4 h-4 accent-brand-600 rounded"
            />
          </label>

          <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 cursor-pointer">
            <div>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
                Daily Dining Menu Updates
              </span>
              <span className="text-[11px] text-slate-400 block">
                Receive breakfast and special chef dinner notices
              </span>
            </div>
            <input
              type="checkbox"
              checked={messReminders}
              onChange={e => setMessReminders(e.target.checked)}
              className="w-4 h-4 accent-brand-600 rounded"
            />
          </label>

          <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 cursor-pointer">
            <div>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
                Hostel Curfew & Attendance Reminders
              </span>
              <span className="text-[11px] text-slate-400 block">
                Alert 30 minutes prior to nightly main gate closure
              </span>
            </div>
            <input
              type="checkbox"
              checked={curfewAlerts}
              onChange={e => setCurfewAlerts(e.target.checked)}
              className="w-4 h-4 accent-brand-600 rounded"
            />
          </label>
        </div>
      </div>

      {/* Reset Seed Data */}
      <div className="p-6 rounded-3xl glass-card border border-rose-200 dark:border-rose-900/60 bg-rose-50/20 dark:bg-rose-950/20 space-y-4">
        <h3 className="text-base font-extrabold text-rose-700 dark:text-rose-400 flex items-center gap-2">
          <Database className="w-4 h-4 text-rose-600" />
          <span>Demo Data Management & Clean Reset</span>
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-300">
          Restore all hostels, rooms, students, complaints, mess menus, and attendance records back to the original demo seed data state.
        </p>

        {!resetConfirm ? (
          <button
            type="button"
            onClick={() => setResetConfirm(true)}
            className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-md transition-colors flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Demo Database to Defaults</span>
          </button>
        ) : (
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-rose-300 dark:border-rose-800 space-y-2">
            <p className="text-xs font-bold text-rose-700 dark:text-rose-300">
              Are you sure? This will reload the default rooms, users, and ticket states.
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleResetData}
                className="px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
              >
                Yes, Reset Everything
              </button>
              <button
                type="button"
                onClick={() => setResetConfirm(false)}
                className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
