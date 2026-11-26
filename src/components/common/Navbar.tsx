import React, { useState } from 'react';
import {
  Bell,
  Sun,
  Moon,
  LogOut,
  Shield,
  User as UserIcon,
  Sparkles,
  Menu,
  X,
  CheckCircle2,
  AlertTriangle,
  Info,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useHostel } from '../../context/HostelContext';
import { UserRole } from '../../types';

interface NavbarProps {
  onOpenMobileSidebar: () => void;
  onNavigate: (page: string) => void;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenMobileSidebar,
  onNavigate,
  onOpenAuth,
}) => {
  const { currentUser, role, logout, switchRole } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { notifications, markNotificationRead, markAllNotificationsRead } = useHostel();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const userNotifications = notifications.filter(
    n => !currentUser || n.userId === currentUser.id || currentUser.role === 'admin'
  );
  const unreadCount = userNotifications.filter(n => !n.read).length;

  const roleBadgeColors: Record<UserRole, string> = {
    student: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800',
    warden: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300 border-indigo-300 dark:border-indigo-800',
    admin: 'bg-purple-100 text-purple-800 dark:bg-purple-950/70 dark:text-purple-300 border-purple-300 dark:border-purple-800',
  };

  return (
    <header className="sticky top-0 z-40 w-full glass border-b border-slate-200/80 dark:border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Mobile hamburger & Brand */}
          <div className="flex items-center gap-3">
            {currentUser && (
              <button
                type="button"
                onClick={onOpenMobileSidebar}
                className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800 focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            )}

            <div
              onClick={() => onNavigate(currentUser ? 'dashboard' : 'landing')}
              className="flex items-center gap-2.5 cursor-pointer group select-none"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform duration-200">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-blue-700 via-indigo-600 to-cyan-600 dark:from-blue-400 dark:via-indigo-300 dark:to-cyan-300 bg-clip-text text-transparent">
                    HostelAI
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                    Smart
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium hidden sm:block">
                  Your Hostel. Smarter. Simpler.
                </span>
              </div>
            </div>
          </div>

          {/* Center: Live Demo Role Switcher (Always available for instant evaluation) */}
          {currentUser && (
            <div className="relative hidden md:flex items-center">
              <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl border border-slate-200 dark:border-slate-700/60 shadow-inner">
                <span className="text-xs font-semibold px-2 text-slate-500 dark:text-slate-400">
                  Role:
                </span>
                <button
                  type="button"
                  onClick={() => switchRole('student')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-all ${
                    role === 'student'
                      ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-sm font-bold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                  }`}
                >
                  Student
                </button>
                <button
                  type="button"
                  onClick={() => switchRole('warden')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-all ${
                    role === 'warden'
                      ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm font-bold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                  }`}
                >
                  Warden
                </button>
                <button
                  type="button"
                  onClick={() => switchRole('admin')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-all ${
                    role === 'admin'
                      ? 'bg-white dark:bg-slate-700 text-purple-600 dark:text-purple-400 shadow-sm font-bold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                  }`}
                >
                  Admin
                </button>
              </div>
            </div>
          )}

          {/* Right: Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 transition-colors"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-600" />
              )}
            </button>

            {currentUser ? (
              <>
                {/* Notifications Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="relative p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 transition-colors"
                    aria-label="Notifications"
                  >
                    <Bell className="w-4 h-4" />
                    {unreadCount > 0 && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-bounce">
                        {unreadCount}
                      </span>
                    )}
                  </button>

                  {showNotifications && (
                    <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl glass-card shadow-soft-lg p-3 z-50 animate-in fade-in slide-in-from-top-2">
                      <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-700">
                        <div className="flex items-center gap-1.5">
                          <Bell className="w-4 h-4 text-brand-600" />
                          <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                            Notifications ({unreadCount} new)
                          </h4>
                        </div>
                        {unreadCount > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              if (currentUser) markAllNotificationsRead(currentUser.id);
                            }}
                            className="text-[11px] text-brand-600 hover:underline dark:text-brand-400 font-medium"
                          >
                            Mark all read
                          </button>
                        )}
                      </div>

                      <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 my-1">
                        {userNotifications.length === 0 ? (
                          <div className="py-6 text-center text-xs text-slate-400">
                            No notifications right now
                          </div>
                        ) : (
                          userNotifications.map(n => (
                            <div
                              key={n.id}
                              onClick={() => {
                                markNotificationRead(n.id);
                                setShowNotifications(false);
                                if (n.link) onNavigate(n.link.replace('#', ''));
                              }}
                              className={`p-2.5 rounded-xl transition-colors cursor-pointer flex gap-2.5 ${
                                !n.read
                                  ? 'bg-blue-50/70 dark:bg-blue-950/40'
                                  : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                              }`}
                            >
                              <div className="mt-0.5">
                                {n.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                                {n.type === 'alert' && <AlertTriangle className="w-4 h-4 text-red-500" />}
                                {n.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-500" />}
                                {n.type === 'info' && <Info className="w-4 h-4 text-blue-500" />}
                              </div>
                              <div className="flex-1 text-left">
                                <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                                  {n.title}
                                </p>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                                  {n.message}
                                </p>
                                <span className="text-[10px] text-slate-400 mt-1 block">
                                  {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* User Profile Pill & Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 p-1.5 rounded-xl border border-slate-200/80 dark:border-slate-700/80 hover:bg-slate-100/60 dark:hover:bg-slate-800/60 transition-colors"
                  >
                    <img
                      src={currentUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80'}
                      alt={currentUser.name}
                      className="w-7 h-7 rounded-lg object-cover ring-2 ring-brand-500/20"
                    />
                    <div className="hidden sm:flex flex-col text-left">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100 leading-tight">
                        {currentUser.name.split(' ')[0]}
                      </span>
                      <span className={`text-[10px] font-semibold uppercase px-1.5 py-0.2 rounded border ${roleBadgeColors[role]}`}>
                        {role}
                      </span>
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-56 rounded-2xl glass-card shadow-soft-lg p-2 z-50 animate-in fade-in">
                      <div className="px-3 py-2 border-b border-slate-200 dark:border-slate-700">
                        <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                          {currentUser.name}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {currentUser.email}
                        </p>
                        <div className="mt-1 flex items-center gap-1.5">
                          <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${roleBadgeColors[role]}`}>
                            {role}
                          </span>
                          {currentUser.roomNumber && (
                            <span className="text-[10px] text-slate-500">
                              Room: {currentUser.roomNumber}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="py-1">
                        <button
                          type="button"
                          onClick={() => {
                            setShowUserMenu(false);
                            onNavigate('profile');
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-left"
                        >
                          <UserIcon className="w-3.5 h-3.5" />
                          View My Profile
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setShowUserMenu(false);
                            onNavigate('settings');
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-left"
                        >
                          <Shield className="w-3.5 h-3.5" />
                          Preferences & Settings
                        </button>
                      </div>

                      {/* Mobile role switcher inside user menu */}
                      <div className="md:hidden py-1 border-t border-slate-200 dark:border-slate-700">
                        <p className="text-[10px] font-semibold text-slate-400 px-3 py-1 uppercase">
                          Switch Demo Role:
                        </p>
                        <div className="grid grid-cols-3 gap-1 px-2">
                          <button
                            type="button"
                            onClick={() => { switchRole('student'); setShowUserMenu(false); }}
                            className={`px-2 py-1 text-[11px] font-bold rounded ${role === 'student' ? 'bg-emerald-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}
                          >
                            Student
                          </button>
                          <button
                            type="button"
                            onClick={() => { switchRole('warden'); setShowUserMenu(false); }}
                            className={`px-2 py-1 text-[11px] font-bold rounded ${role === 'warden' ? 'bg-indigo-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}
                          >
                            Warden
                          </button>
                          <button
                            type="button"
                            onClick={() => { switchRole('admin'); setShowUserMenu(false); }}
                            className={`px-2 py-1 text-[11px] font-bold rounded ${role === 'admin' ? 'bg-purple-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}
                          >
                            Admin
                          </button>
                        </div>
                      </div>

                      <div className="pt-1 border-t border-slate-200 dark:border-slate-700">
                        <button
                          type="button"
                          onClick={() => {
                            setShowUserMenu(false);
                            logout();
                            onNavigate('landing');
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg text-left"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md shadow-blue-500/25 transition-all hover:scale-[1.02]"
                >
                  Sign In / Demo
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
