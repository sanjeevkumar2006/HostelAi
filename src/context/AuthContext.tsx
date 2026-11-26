import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { StorageService } from '../services/storage';

interface AuthContextType {
  currentUser: User | null;
  users: User[];
  role: UserRole;
  isAuthenticated: boolean;
  login: (email: string, role?: UserRole) => boolean;
  logout: () => void;
  signup: (userData: Partial<User>) => User;
  switchRole: (role: UserRole) => void;
  updateProfile: (updatedData: Partial<User>) => void;
  resetPasswordEmail: (email: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    StorageService.init();
    const storedUsers = StorageService.getUsers();
    setUsers(storedUsers);
    const storedCurrent = StorageService.getCurrentUser();
    setCurrentUser(storedCurrent);
  }, []);

  const login = (email: string, desiredRole?: UserRole): boolean => {
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (found) {
      setCurrentUser(found);
      StorageService.setCurrentUser(found);
      return true;
    }
    // If not found, create a demo user session for smooth testing
    if (desiredRole) {
      switchRole(desiredRole);
      return true;
    }
    return false;
  };

  const logout = () => {
    // Return to guest / landing or keep state for demo
    setCurrentUser(null);
  };

  const signup = (userData: Partial<User>): User => {
    const newUser: User = {
      id: 'usr-' + Date.now(),
      name: userData.name || 'New User',
      email: userData.email || `user${Date.now()}@hostelai.edu`,
      role: userData.role || 'student',
      avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80`,
      phone: userData.phone || '+91 98000 00000',
      createdAt: new Date().toISOString(),
      studentId: userData.role === 'student' ? (userData.studentId || `STU-${Date.now().toString().slice(-4)}`) : undefined,
      department: userData.department || 'Engineering',
      year: userData.year || '1st Year',
      hostelId: 'h-1',
      hostelName: 'Aryabhatta Boys Residence',
      roomNumber: 'Unassigned',
      emergencyContact: userData.emergencyContact || {
        name: 'Guardian',
        relationship: 'Parent',
        phone: '+91 98000 00001',
      },
    };

    const updated = [newUser, ...users];
    setUsers(updated);
    StorageService.saveUsers(updated);
    setCurrentUser(newUser);
    StorageService.setCurrentUser(newUser);
    return newUser;
  };

  const switchRole = (newRole: UserRole) => {
    // Find matching demo account in storage
    const targetUser = users.find(u => u.role === newRole) || users[0];
    if (targetUser) {
      setCurrentUser(targetUser);
      StorageService.setCurrentUser(targetUser);
    }
  };

  const updateProfile = (updatedData: Partial<User>) => {
    if (!currentUser) return;
    const updatedUser: User = { ...currentUser, ...updatedData };
    setCurrentUser(updatedUser);
    StorageService.setCurrentUser(updatedUser);

    const updatedUsers = users.map(u => (u.id === currentUser.id ? updatedUser : u));
    setUsers(updatedUsers);
    StorageService.saveUsers(updatedUsers);
  };

  const resetPasswordEmail = (email: string): boolean => {
    console.log(`Password reset instructions simulated for ${email}`);
    return true;
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        users,
        role: currentUser?.role || 'student',
        isAuthenticated: !!currentUser,
        login,
        logout,
        signup,
        switchRole,
        updateProfile,
        resetPasswordEmail,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
