import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { HostelProvider } from './context/HostelContext';
import { Navbar } from './components/common/Navbar';
import { Sidebar } from './components/common/Sidebar';
import { LandingPage } from './components/landing/LandingPage';
import { AuthModal } from './components/auth/AuthModal';
import { StudentDashboard } from './components/dashboard/StudentDashboard';
import { WardenDashboard } from './components/dashboard/WardenDashboard';
import { AdminDashboard } from './components/dashboard/AdminDashboard';
import { RoomManagement } from './components/rooms/RoomManagement';
import { ComplaintModule } from './components/complaints/ComplaintModule';
import { MessModule } from './components/mess/MessModule';
import { AttendanceModule } from './components/attendance/AttendanceModule';
import { FeeModule } from './components/fees/FeeModule';
import { AnnouncementModule } from './components/announcements/AnnouncementModule';
import { EventModule } from './components/events/EventModule';
import { HostelAIAssistant } from './components/ai/HostelAIAssistant';
import { ProfileModule } from './components/profile/ProfileModule';
import { AnalyticsModule } from './components/analytics/AnalyticsModule';
import { SettingsModule } from './components/settings/SettingsModule';
import { StudentDirectory } from './components/users/StudentDirectory';
import { HostelManagement } from './components/hostels/HostelManagement';
import { Bot, Sparkles } from 'lucide-react';
import { UserRole } from './types';

const MainApp: React.FC = () => {
  const { currentUser, role, switchRole } = useAuth();

  const [currentPage, setCurrentPage] = useState<string>('dashboard');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // If user clicks on demo from landing
  const handleSelectDemoRole = (demoRole: UserRole) => {
    switchRole(demoRole);
    setCurrentPage('dashboard');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'landing':
        return (
          <LandingPage
            onOpenAuth={() => setIsAuthModalOpen(true)}
            onSelectDemoRole={handleSelectDemoRole}
          />
        );

      case 'dashboard':
        if (role === 'student') {
          return <StudentDashboard onNavigate={setCurrentPage} />;
        } else if (role === 'warden') {
          return <WardenDashboard onNavigate={setCurrentPage} />;
        } else {
          return <AdminDashboard onNavigate={setCurrentPage} />;
        }

      case 'room':
      case 'rooms':
        return <RoomManagement />;

      case 'mess':
        return <MessModule />;

      case 'complaints':
        return <ComplaintModule />;

      case 'attendance':
        return <AttendanceModule />;

      case 'fees':
        return <FeeModule />;

      case 'announcements':
        return <AnnouncementModule />;

      case 'events':
        return <EventModule />;

      case 'ai-assistant':
        return <HostelAIAssistant />;

      case 'profile':
        return <ProfileModule />;

      case 'analytics':
      case 'reports':
        return <AnalyticsModule />;

      case 'settings':
        return <SettingsModule />;

      case 'students':
        return <StudentDirectory viewRoleFilter="student" />;

      case 'wardens':
        return <StudentDirectory viewRoleFilter="warden" />;

      case 'hostels':
        return <HostelManagement />;

      default:
        return <StudentDashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col transition-colors selection:bg-brand-500 selection:text-white">
      {/* Top Universal Navbar */}
      <Navbar
        onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        onNavigate={setCurrentPage}
        onOpenAuth={() => setIsAuthModalOpen(true)}
      />

      {/* Main Body Layout */}
      {!currentUser || currentPage === 'landing' ? (
        <div className="flex-1">
          <LandingPage
            onOpenAuth={() => setIsAuthModalOpen(true)}
            onSelectDemoRole={handleSelectDemoRole}
          />
        </div>
      ) : (
        <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex gap-6">
          {/* Role-Based Sidebar */}
          <Sidebar
            currentPage={currentPage}
            onNavigate={setCurrentPage}
            isOpenMobile={isMobileSidebarOpen}
            onCloseMobile={() => setIsMobileSidebarOpen(false)}
          />

          {/* Main Content Pane */}
          <main className="flex-1 min-w-0 pb-16">
            {renderCurrentPage()}
          </main>
        </div>
      )}

      {/* Floating Quick AI Assistant Launcher (When logged in and not on AI assistant page) */}
      {currentUser && currentPage !== 'landing' && currentPage !== 'ai-assistant' && (
        <button
          type="button"
          onClick={() => setCurrentPage('ai-assistant')}
          className="fixed bottom-6 right-6 z-40 p-3.5 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-500 text-white shadow-xl shadow-blue-500/35 hover:scale-110 active:scale-95 transition-all flex items-center gap-2 group"
          title="Open HostelAI Assistant"
        >
          <Bot className="w-5 h-5 animate-pulse" />
          <span className="hidden sm:inline text-xs font-extrabold pr-1">Ask AI</span>
        </button>
      )}

      {/* Global Authentication Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={() => setCurrentPage('dashboard')}
      />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <HostelProvider>
          <MainApp />
        </HostelProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
