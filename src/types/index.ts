export type UserRole = 'student' | 'warden' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone: string;
  createdAt: string;
  // Student-specific fields
  studentId?: string;
  department?: string;
  year?: string;
  hostelId?: string;
  hostelName?: string;
  roomId?: string;
  roomNumber?: string;
  emergencyContact?: {
    name: string;
    relationship: string;
    phone: string;
  };
  // Warden-specific fields
  assignedHostelId?: string;
  assignedHostelName?: string;
  officeLocation?: string;
}

export type RoomType = 'single' | 'double' | 'triple' | 'quad';
export type RoomStatus = 'available' | 'partially_occupied' | 'occupied' | 'maintenance';

export interface Bed {
  id: string;
  bedNumber: number;
  isOccupied: boolean;
  studentId?: string;
  studentName?: string;
}

export interface Room {
  id: string;
  hostelId: string;
  hostelName: string;
  floor: number;
  roomNumber: string;
  type: RoomType;
  capacity: number;
  occupiedBeds: number;
  status: RoomStatus;
  monthlyRent: number;
  amenities: string[];
  beds: Bed[];
}

export interface Hostel {
  id: string;
  name: string;
  code: string;
  gender: 'boys' | 'girls' | 'co-ed';
  totalRooms: number;
  totalFloors: number;
  totalCapacity: number;
  currentOccupancy: number;
  wardenName: string;
  wardenPhone: string;
  wardenEmail: string;
  address: string;
  curfewTime: string;
}

export type ComplaintCategory =
  | 'electricity'
  | 'water'
  | 'wifi'
  | 'cleaning'
  | 'plumbing'
  | 'maintenance'
  | 'food'
  | 'other';

export type ComplaintPriority = 'low' | 'medium' | 'high' | 'urgent';

export type ComplaintStatus =
  | 'submitted'
  | 'assigned'
  | 'in_progress'
  | 'resolved'
  | 'rejected';

export interface Complaint {
  id: string;
  referenceNo: string;
  title: string;
  description: string;
  category: ComplaintCategory;
  priority: ComplaintPriority;
  status: ComplaintStatus;
  studentId: string;
  studentName: string;
  roomNumber: string;
  hostelId: string;
  hostelName: string;
  submittedAt: string;
  updatedAt: string;
  assignedTo?: string;
  resolutionNotes?: string;
  resolvedAt?: string;
  photoUrl?: string;
}

export type MealType = 'breakfast' | 'lunch' | 'snacks' | 'dinner';

export interface MealItem {
  id: string;
  name: string;
  description?: string;
  isVeg: boolean;
  calories?: number;
  allergens?: string[];
}

export interface DailyMessMenu {
  id: string;
  dayOfWeek: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  dateStr?: string;
  breakfast: {
    items: string[];
    timing: string;
  };
  lunch: {
    items: string[];
    timing: string;
  };
  snacks: {
    items: string[];
    timing: string;
  };
  dinner: {
    items: string[];
    timing: string;
    specialItem?: string;
  };
}

export interface MessFeedback {
  id: string;
  studentId: string;
  studentName: string;
  mealType: MealType;
  date: string;
  rating: number; // 1-5
  comment: string;
  foodQualityRating: number;
  hygieneRating: number;
  createdAt: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  roomNumber: string;
  hostelId: string;
  date: string;
  status: 'present' | 'absent' | 'on_leave' | 'late';
  entryTime?: string;
  exitTime?: string;
  remarks?: string;
}

export interface GatePassLog {
  id: string;
  studentId: string;
  studentName: string;
  roomNumber: string;
  hostelName: string;
  reason: string;
  outTime: string;
  expectedInTime: string;
  actualInTime?: string;
  isLate: boolean;
  status: 'approved' | 'out' | 'returned' | 'overdue';
}

export interface FeeStructure {
  id: string;
  semester: string;
  academicYear: string;
  roomRent: number;
  messCharges: number;
  maintenanceFee: number;
  securityDeposit: number;
  wifiUtilityFee: number;
  totalAmount: number;
  dueDate: string;
}

export interface PaymentTransaction {
  id: string;
  transactionRef: string;
  studentId: string;
  studentName: string;
  roomNumber: string;
  amount: number;
  paymentMethod: 'UPI' | 'NetBanking' | 'Card' | 'Cash (Office)';
  paidAt: string;
  status: 'success' | 'pending' | 'failed';
  receiptNumber: string;
  breakdown: {
    roomRent: number;
    messCharges: number;
    utilities: number;
  };
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  category: 'general' | 'holiday' | 'maintenance' | 'mess' | 'urgent' | 'event';
  priority: 'normal' | 'important' | 'critical';
  publishedBy: string;
  authorRole: string;
  publishedAt: string;
  targetHostelId?: string; // 'all' or specific hostel id
  targetHostelName?: string;
  expiresAt?: string;
}

export interface HostelEvent {
  id: string;
  title: string;
  description: string;
  category: 'cultural' | 'sports' | 'workshop' | 'celebration' | 'academic';
  date: string;
  time: string;
  venue: string;
  organizer: string;
  maxParticipants: number;
  registeredStudentIds: string[];
  bannerGradient: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'alert';
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  suggestedQuestions?: string[];
  contextData?: {
    type?: string;
    details?: Record<string, any>;
  };
}
