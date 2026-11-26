import {
  Hostel,
  Room,
  User,
  Complaint,
  DailyMessMenu,
  MessFeedback,
  AttendanceRecord,
  GatePassLog,
  FeeStructure,
  PaymentTransaction,
  Announcement,
  HostelEvent,
  NotificationItem,
} from '../types';
import {
  SEED_HOSTELS,
  SEED_ROOMS,
  SEED_USERS,
  SEED_COMPLAINTS,
  SEED_MESS_MENUS,
  SEED_MESS_FEEDBACK,
  SEED_ATTENDANCE,
  SEED_GATE_PASSES,
  SEED_FEE_STRUCTURE,
  SEED_PAYMENTS,
  SEED_ANNOUNCEMENTS,
  SEED_EVENTS,
  SEED_NOTIFICATIONS,
} from '../data/seedData';

const STORAGE_KEYS = {
  USERS: 'hostelai_users_v1',
  CURRENT_USER: 'hostelai_current_user_v1',
  HOSTELS: 'hostelai_hostels_v1',
  ROOMS: 'hostelai_rooms_v1',
  COMPLAINTS: 'hostelai_complaints_v1',
  MESS_MENUS: 'hostelai_mess_menus_v1',
  MESS_FEEDBACK: 'hostelai_mess_feedback_v1',
  ATTENDANCE: 'hostelai_attendance_v1',
  GATE_PASSES: 'hostelai_gate_passes_v1',
  FEE_STRUCTURE: 'hostelai_fee_structure_v1',
  PAYMENTS: 'hostelai_payments_v1',
  ANNOUNCEMENTS: 'hostelai_announcements_v1',
  EVENTS: 'hostelai_events_v1',
  NOTIFICATIONS: 'hostelai_notifications_v1',
  THEME: 'hostelai_theme_v1',
};

// Safe local storage helper
function getItem<T>(key: string, defaultValue: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return defaultValue;
    return JSON.parse(raw) as T;
  } catch (err) {
    console.warn(`Failed reading key ${key} from storage:`, err);
    return defaultValue;
  }
}

function setItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`Failed writing key ${key} to storage:`, err);
  }
}

export const StorageService = {
  init() {
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
      this.resetAllData();
    }
  },

  resetAllData() {
    setItem(STORAGE_KEYS.USERS, SEED_USERS);
    setItem(STORAGE_KEYS.CURRENT_USER, SEED_USERS[0]); // default to demo student
    setItem(STORAGE_KEYS.HOSTELS, SEED_HOSTELS);
    setItem(STORAGE_KEYS.ROOMS, SEED_ROOMS);
    setItem(STORAGE_KEYS.COMPLAINTS, SEED_COMPLAINTS);
    setItem(STORAGE_KEYS.MESS_MENUS, SEED_MESS_MENUS);
    setItem(STORAGE_KEYS.MESS_FEEDBACK, SEED_MESS_FEEDBACK);
    setItem(STORAGE_KEYS.ATTENDANCE, SEED_ATTENDANCE);
    setItem(STORAGE_KEYS.GATE_PASSES, SEED_GATE_PASSES);
    setItem(STORAGE_KEYS.FEE_STRUCTURE, SEED_FEE_STRUCTURE);
    setItem(STORAGE_KEYS.PAYMENTS, SEED_PAYMENTS);
    setItem(STORAGE_KEYS.ANNOUNCEMENTS, SEED_ANNOUNCEMENTS);
    setItem(STORAGE_KEYS.EVENTS, SEED_EVENTS);
    setItem(STORAGE_KEYS.NOTIFICATIONS, SEED_NOTIFICATIONS);
  },

  // Auth / Users
  getUsers(): User[] {
    return getItem<User[]>(STORAGE_KEYS.USERS, SEED_USERS);
  },
  saveUsers(users: User[]) {
    setItem(STORAGE_KEYS.USERS, users);
  },
  getCurrentUser(): User {
    const user = getItem<User | null>(STORAGE_KEYS.CURRENT_USER, null);
    return user || SEED_USERS[0];
  },
  setCurrentUser(user: User) {
    setItem(STORAGE_KEYS.CURRENT_USER, user);
  },

  // Hostels
  getHostels(): Hostel[] {
    return getItem<Hostel[]>(STORAGE_KEYS.HOSTELS, SEED_HOSTELS);
  },
  saveHostels(hostels: Hostel[]) {
    setItem(STORAGE_KEYS.HOSTELS, hostels);
  },

  // Rooms
  getRooms(): Room[] {
    return getItem<Room[]>(STORAGE_KEYS.ROOMS, SEED_ROOMS);
  },
  saveRooms(rooms: Room[]) {
    setItem(STORAGE_KEYS.ROOMS, rooms);
  },

  // Complaints
  getComplaints(): Complaint[] {
    return getItem<Complaint[]>(STORAGE_KEYS.COMPLAINTS, SEED_COMPLAINTS);
  },
  saveComplaints(complaints: Complaint[]) {
    setItem(STORAGE_KEYS.COMPLAINTS, complaints);
  },

  // Mess
  getMessMenus(): DailyMessMenu[] {
    return getItem<DailyMessMenu[]>(STORAGE_KEYS.MESS_MENUS, SEED_MESS_MENUS);
  },
  saveMessMenus(menus: DailyMessMenu[]) {
    setItem(STORAGE_KEYS.MESS_MENUS, menus);
  },
  getMessFeedback(): MessFeedback[] {
    return getItem<MessFeedback[]>(STORAGE_KEYS.MESS_FEEDBACK, SEED_MESS_FEEDBACK);
  },
  saveMessFeedback(feedback: MessFeedback[]) {
    setItem(STORAGE_KEYS.MESS_FEEDBACK, feedback);
  },

  // Attendance
  getAttendance(): AttendanceRecord[] {
    return getItem<AttendanceRecord[]>(STORAGE_KEYS.ATTENDANCE, SEED_ATTENDANCE);
  },
  saveAttendance(records: AttendanceRecord[]) {
    setItem(STORAGE_KEYS.ATTENDANCE, records);
  },
  getGatePasses(): GatePassLog[] {
    return getItem<GatePassLog[]>(STORAGE_KEYS.GATE_PASSES, SEED_GATE_PASSES);
  },
  saveGatePasses(passes: GatePassLog[]) {
    setItem(STORAGE_KEYS.GATE_PASSES, passes);
  },

  // Fees
  getFeeStructure(): FeeStructure {
    return getItem<FeeStructure>(STORAGE_KEYS.FEE_STRUCTURE, SEED_FEE_STRUCTURE);
  },
  saveFeeStructure(fee: FeeStructure) {
    setItem(STORAGE_KEYS.FEE_STRUCTURE, fee);
  },
  getPayments(): PaymentTransaction[] {
    return getItem<PaymentTransaction[]>(STORAGE_KEYS.PAYMENTS, SEED_PAYMENTS);
  },
  savePayments(payments: PaymentTransaction[]) {
    setItem(STORAGE_KEYS.PAYMENTS, payments);
  },

  // Announcements
  getAnnouncements(): Announcement[] {
    return getItem<Announcement[]>(STORAGE_KEYS.ANNOUNCEMENTS, SEED_ANNOUNCEMENTS);
  },
  saveAnnouncements(announcements: Announcement[]) {
    setItem(STORAGE_KEYS.ANNOUNCEMENTS, announcements);
  },

  // Events
  getEvents(): HostelEvent[] {
    return getItem<HostelEvent[]>(STORAGE_KEYS.EVENTS, SEED_EVENTS);
  },
  saveEvents(events: HostelEvent[]) {
    setItem(STORAGE_KEYS.EVENTS, events);
  },

  // Notifications
  getNotifications(): NotificationItem[] {
    return getItem<NotificationItem[]>(STORAGE_KEYS.NOTIFICATIONS, SEED_NOTIFICATIONS);
  },
  saveNotifications(notifs: NotificationItem[]) {
    setItem(STORAGE_KEYS.NOTIFICATIONS, notifs);
  },

  // Theme
  getTheme(): 'light' | 'dark' {
    return (localStorage.getItem(STORAGE_KEYS.THEME) as 'light' | 'dark') || 'light';
  },
  setTheme(theme: 'light' | 'dark') {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  },
};
