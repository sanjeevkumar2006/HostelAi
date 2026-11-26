import React from 'react';
import {
  LayoutDashboard,
  BedDouble,
  UtensilsCrossed,
  LifeBuoy,
  ClipboardCheck,
  CreditCard,
  Megaphone,
  CalendarCheck,
  Bot,
  User,
  Settings,
  Building2,
  Users,
  ShieldCheck,
  BarChart3,
  FileSpreadsheet,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  onNavigate,
  isOpenMobile,
  onCloseMobile,
}) => {
  const { role, currentUser } = useAuth();

  // Specification 18:
  // Student navigation (11 items):
  // 1. Dashboard, 2. My Room, 3. Mess Menu, 4. Complaints, 5. Attendance, 6. Fees, 7. Announcements, 8. Events, 9. HostelAI Assistant, 10. Profile, 11. Settings
  const studentNav: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'room', label: 'My Room', icon: BedDouble },
    { id: 'mess', label: 'Mess Menu', icon: UtensilsCrossed },
    { id: 'complaints', label: 'Complaints', icon: LifeBuoy },
    { id: 'attendance', label: 'Attendance', icon: ClipboardCheck },
    { id: 'fees', label: 'Fees & Dues', icon: CreditCard },
    { id: 'announcements', label: 'Announcements', icon: Megaphone },
    { id: 'events', label: 'Hostel Events', icon: CalendarCheck },
    { id: 'ai-assistant', label: 'HostelAI Assistant', icon: Bot, badge: 'AI' },
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  // Warden navigation (9 items):
  // 1. Dashboard, 2. Students, 3. Room Management, 4. Complaints, 5. Attendance, 6. Mess Management, 7. Announcements, 8. Reports, 9. Settings
  const wardenNav: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'rooms', label: 'Room Management', icon: BedDouble },
    { id: 'complaints', label: 'Complaints', icon: LifeBuoy },
    { id: 'attendance', label: 'Attendance', icon: ClipboardCheck },
    { id: 'mess', label: 'Mess Management', icon: UtensilsCrossed },
    { id: 'announcements', label: 'Announcements', icon: Megaphone },
    { id: 'reports', label: 'Reports & Export', icon: FileSpreadsheet },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  // Admin navigation (14 items):
  // 1. Dashboard, 2. Hostel Management, 3. Students, 4. Wardens, 5. Room Management, 6. Complaints, 7. Fees, 8. Mess Management, 9. Attendance, 10. Announcements, 11. Events, 12. Analytics, 13. Reports, 14. Settings
  const adminNav: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'hostels', label: 'Hostel Management', icon: Building2 },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'wardens', label: 'Wardens', icon: ShieldCheck },
    { id: 'rooms', label: 'Room Management', icon: BedDouble },
    { id: 'complaints', label: 'Complaints', icon: LifeBuoy },
    { id: 'fees', label: 'Fees & Finance', icon: CreditCard },
    { id: 'mess', label: 'Mess Management', icon: UtensilsCrossed },
    { id: 'attendance', label: 'Attendance', icon: ClipboardCheck },
    { id: 'announcements', label: 'Announcements', icon: Megaphone },
    { id: 'events', label: 'Events', icon: CalendarCheck },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'reports', label: 'Reports', icon: FileSpreadsheet },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const currentNav =
    role === 'student' ? studentNav : role === 'warden' ? wardenNav : adminNav;

  const handleItemClick = (id: string) => {
    onNavigate(id);
    onCloseMobile();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed lg:sticky top-0 lg:top-16 left-0 z-50 lg:z-30 h-full lg:h-[calc(100vh-4rem)] w-64 bg-white/95 dark:bg-slate-900/95 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none border-r border-slate-200/80 dark:border-slate-800/80 flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Mobile Header */}
        <div className="p-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 lg:hidden">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold text-sm">
              H
            </div>
            <span className="font-bold text-slate-900 dark:text-white">HostelAI Menu</span>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation items list */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          <div className="px-3 mb-2">
            <span className="text-[10px] font-extrabold tracking-wider uppercase text-slate-400 dark:text-slate-500">
              {role === 'student' ? 'Student Portal' : role === 'warden' ? 'Warden Portal' : 'Admin Console'}
            </span>
          </div>

          {currentNav.map(item => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleItemClick(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/25'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                      isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400 group-hover:text-brand-600'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom User Card in Sidebar */}
        <div className="p-3 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/50">
          <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-sm">
            <img
              src={currentUser?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80'}
              alt="User"
              className="w-8 h-8 rounded-lg object-cover ring-1 ring-slate-300 dark:ring-slate-700"
            />
            <div className="flex-1 min-w-0 text-left">
              <p className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                {currentUser?.name || 'Guest User'}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 capitalize truncate">
                {role} {currentUser?.roomNumber ? `• ${currentUser.roomNumber}` : ''}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
