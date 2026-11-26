import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Hostel,
  Room,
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
  ComplaintStatus,
  ComplaintPriority,
  ComplaintCategory,
  MealType
} from '../types';
import { StorageService } from '../services/storage';

interface HostelContextType {
  hostels: Hostel[];
  rooms: Room[];
  complaints: Complaint[];
  messMenus: DailyMessMenu[];
  messFeedback: MessFeedback[];
  attendance: AttendanceRecord[];
  gatePasses: GatePassLog[];
  feeStructure: FeeStructure;
  payments: PaymentTransaction[];
  announcements: Announcement[];
  events: HostelEvent[];
  notifications: NotificationItem[];

  // Room operations
  addRoom: (roomData: Omit<Room, 'id' | 'occupiedBeds' | 'status' | 'beds'> & { bedCount: number }) => { success: boolean; message: string };
  updateRoom: (roomId: string, updates: Partial<Room>) => void;
  allocateBed: (roomId: string, bedNumber: number, studentId: string, studentName: string) => { success: boolean; message: string };
  deallocateBed: (roomId: string, bedNumber: number) => { success: boolean; message: string };
  
  // Complaint operations
  addComplaint: (data: {
    title: string;
    description: string;
    category: ComplaintCategory;
    priority: ComplaintPriority;
    studentId: string;
    studentName: string;
    roomNumber: string;
    hostelId: string;
    hostelName: string;
    photoUrl?: string;
  }) => Complaint;
  updateComplaintStatus: (complaintId: string, status: ComplaintStatus, resolutionNotes?: string, assignedTo?: string) => void;

  // Mess operations
  updateMessMenu: (menuId: string, updates: Partial<DailyMessMenu>) => void;
  addMessFeedback: (data: {
    studentId: string;
    studentName: string;
    mealType: MealType;
    rating: number;
    comment: string;
    foodQualityRating: number;
    hygieneRating: number;
  }) => void;

  // Attendance & Gate Pass
  markAttendance: (studentId: string, status: AttendanceRecord['status'], remarks?: string) => void;
  requestGatePass: (data: {
    studentId: string;
    studentName: string;
    roomNumber: string;
    hostelName: string;
    reason: string;
    outTime: string;
    expectedInTime: string;
  }) => GatePassLog;
  updateGatePassStatus: (id: string, status: GatePassLog['status'], actualInTime?: string) => void;

  // Fees & Payments
  recordDemoPayment: (data: {
    studentId: string;
    studentName: string;
    roomNumber: string;
    amount: number;
    paymentMethod: 'UPI' | 'NetBanking' | 'Card' | 'Cash (Office)';
    breakdown?: { roomRent: number; messCharges: number; utilities: number };
  }) => PaymentTransaction;
  updateFeeStructure: (updates: Partial<FeeStructure>) => void;

  // Announcements
  addAnnouncement: (data: Omit<Announcement, 'id' | 'publishedAt'>) => Announcement;
  deleteAnnouncement: (id: string) => void;

  // Events
  registerForEvent: (eventId: string, studentId: string) => { success: boolean; message: string };
  cancelEventRegistration: (eventId: string, studentId: string) => void;
  addEvent: (eventData: Omit<HostelEvent, 'id' | 'registeredStudentIds'>) => HostelEvent;

  // Notifications
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (userId: string) => void;
  addNotification: (notif: Omit<NotificationItem, 'id' | 'createdAt' | 'read'>) => void;

  // Reset
  resetAllData: () => void;
}

const HostelContext = createContext<HostelContextType | undefined>(undefined);

export const HostelProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hostels, setHostels] = useState<Hostel[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [messMenus, setMessMenus] = useState<DailyMessMenu[]>([]);
  const [messFeedback, setMessFeedback] = useState<MessFeedback[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [gatePasses, setGatePasses] = useState<GatePassLog[]>([]);
  const [feeStructure, setFeeStructure] = useState<FeeStructure>({} as FeeStructure);
  const [payments, setPayments] = useState<PaymentTransaction[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [events, setEvents] = useState<HostelEvent[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const loadData = () => {
    StorageService.init();
    setHostels(StorageService.getHostels());
    setRooms(StorageService.getRooms());
    setComplaints(StorageService.getComplaints());
    setMessMenus(StorageService.getMessMenus());
    setMessFeedback(StorageService.getMessFeedback());
    setAttendance(StorageService.getAttendance());
    setGatePasses(StorageService.getGatePasses());
    setFeeStructure(StorageService.getFeeStructure());
    setPayments(StorageService.getPayments());
    setAnnouncements(StorageService.getAnnouncements());
    setEvents(StorageService.getEvents());
    setNotifications(StorageService.getNotifications());
  };

  useEffect(() => {
    loadData();
  }, []);

  // Helper to re-calculate room status based on beds
  const recalculateRoomStatus = (room: Room): Room => {
    if (room.status === 'maintenance') return room;
    const occupied = room.beds.filter(b => b.isOccupied).length;
    let status: Room['status'] = 'available';
    if (occupied === room.capacity) {
      status = 'occupied';
    } else if (occupied > 0) {
      status = 'partially_occupied';
    }
    return {
      ...room,
      occupiedBeds: occupied,
      status,
    };
  };

  // ROOM OPERATIONS
  const addRoom = (roomData: Omit<Room, 'id' | 'occupiedBeds' | 'status' | 'beds'> & { bedCount: number }) => {
    // Check if room number already exists in this hostel
    const exists = rooms.some(
      r => r.hostelId === roomData.hostelId && r.roomNumber.toLowerCase() === roomData.roomNumber.toLowerCase()
    );
    if (exists) {
      return { success: false, message: `Room ${roomData.roomNumber} already exists in this hostel.` };
    }

    const roomId = 'room-' + Date.now();
    const beds = Array.from({ length: roomData.bedCount }, (_, idx) => ({
      id: `b-${roomId}-${idx + 1}`,
      bedNumber: idx + 1,
      isOccupied: false,
    }));

    const newRoom: Room = {
      id: roomId,
      hostelId: roomData.hostelId,
      hostelName: roomData.hostelName,
      floor: roomData.floor,
      roomNumber: roomData.roomNumber,
      type: roomData.type,
      capacity: roomData.bedCount,
      occupiedBeds: 0,
      status: 'available',
      monthlyRent: roomData.monthlyRent,
      amenities: roomData.amenities,
      beds,
    };

    const updated = [...rooms, newRoom];
    setRooms(updated);
    StorageService.saveRooms(updated);
    return { success: true, message: `Room ${newRoom.roomNumber} added successfully!` };
  };

  const updateRoom = (roomId: string, updates: Partial<Room>) => {
    const updated = rooms.map(r => {
      if (r.id === roomId) {
        return recalculateRoomStatus({ ...r, ...updates });
      }
      return r;
    });
    setRooms(updated);
    StorageService.saveRooms(updated);
  };

  const allocateBed = (roomId: string, bedNumber: number, studentId: string, studentName: string) => {
    // 1. Safety Check: Verify student is not already allocated to any bed in any room
    const alreadyAllocated = rooms.some(r =>
      r.beds.some(b => b.isOccupied && b.studentId === studentId)
    );
    if (alreadyAllocated) {
      return {
        success: false,
        message: `Allocation failed: Student ${studentName} is already assigned to a bed. Please deallocate first to prevent double allocation.`,
      };
    }

    // 2. Find target room
    const room = rooms.find(r => r.id === roomId);
    if (!room) {
      return { success: false, message: 'Room not found.' };
    }

    if (room.status === 'maintenance') {
      return { success: false, message: 'Cannot allocate beds in a room currently marked for maintenance.' };
    }

    // 3. Check if target bed is already occupied
    const targetBed = room.beds.find(b => b.bedNumber === bedNumber);
    if (!targetBed) {
      return { success: false, message: `Bed #${bedNumber} does not exist in room ${room.roomNumber}.` };
    }
    if (targetBed.isOccupied) {
      return { success: false, message: `Double Allocation Prevented: Bed #${bedNumber} is already occupied by ${targetBed.studentName}.` };
    }

    // 4. Update the room beds
    const updatedBeds = room.beds.map(b => {
      if (b.bedNumber === bedNumber) {
        return {
          ...b,
          isOccupied: true,
          studentId,
          studentName,
        };
      }
      return b;
    });

    const updatedRoom = recalculateRoomStatus({
      ...room,
      beds: updatedBeds,
    });

    const updatedRooms = rooms.map(r => (r.id === roomId ? updatedRoom : r));
    setRooms(updatedRooms);
    StorageService.saveRooms(updatedRooms);

    // Update user record if it's the current user or stored student
    const users = StorageService.getUsers();
    const updatedUsers = users.map(u => {
      if (u.id === studentId) {
        return {
          ...u,
          hostelId: room.hostelId,
          hostelName: room.hostelName,
          roomId: room.id,
          roomNumber: room.roomNumber,
        };
      }
      return u;
    });
    StorageService.saveUsers(updatedUsers);

    return {
      success: true,
      message: `Bed #${bedNumber} in Room ${room.roomNumber} successfully assigned to ${studentName}.`,
    };
  };

  const deallocateBed = (roomId: string, bedNumber: number) => {
    const room = rooms.find(r => r.id === roomId);
    if (!room) return { success: false, message: 'Room not found.' };

    let studentIdFreed: string | undefined;

    const updatedBeds = room.beds.map(b => {
      if (b.bedNumber === bedNumber) {
        studentIdFreed = b.studentId;
        return {
          ...b,
          isOccupied: false,
          studentId: undefined,
          studentName: undefined,
        };
      }
      return b;
    });

    const updatedRoom = recalculateRoomStatus({
      ...room,
      beds: updatedBeds,
    });

    const updatedRooms = rooms.map(r => (r.id === roomId ? updatedRoom : r));
    setRooms(updatedRooms);
    StorageService.saveRooms(updatedRooms);

    if (studentIdFreed) {
      const users = StorageService.getUsers();
      const updatedUsers = users.map(u => {
        if (u.id === studentIdFreed) {
          return {
            ...u,
            roomNumber: 'Unassigned',
            roomId: undefined,
          };
        }
        return u;
      });
      StorageService.saveUsers(updatedUsers);
    }

    return { success: true, message: `Bed #${bedNumber} deallocated successfully.` };
  };

  // COMPLAINT OPERATIONS
  const addComplaint = (data: {
    title: string;
    description: string;
    category: ComplaintCategory;
    priority: ComplaintPriority;
    studentId: string;
    studentName: string;
    roomNumber: string;
    hostelId: string;
    hostelName: string;
    photoUrl?: string;
  }): Complaint => {
    const newComplaint: Complaint = {
      id: 'comp-' + Date.now(),
      referenceNo: `CMP-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      title: data.title,
      description: data.description,
      category: data.category,
      priority: data.priority,
      status: 'submitted',
      studentId: data.studentId,
      studentName: data.studentName,
      roomNumber: data.roomNumber,
      hostelId: data.hostelId,
      hostelName: data.hostelName,
      submittedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      photoUrl: data.photoUrl,
    };

    const updated = [newComplaint, ...complaints];
    setComplaints(updated);
    StorageService.saveComplaints(updated);

    // Also trigger a system notification
    addNotification({
      userId: data.studentId,
      title: 'Complaint Registered',
      message: `Your complaint #${newComplaint.referenceNo} ("${data.title}") was logged. Status: Submitted.`,
      type: 'info',
      link: '#complaints',
    });

    return newComplaint;
  };

  const updateComplaintStatus = (
    complaintId: string,
    status: ComplaintStatus,
    resolutionNotes?: string,
    assignedTo?: string
  ) => {
    let affectedStudentId = '';
    let refNo = '';

    const updated = complaints.map(c => {
      if (c.id === complaintId) {
        affectedStudentId = c.studentId;
        refNo = c.referenceNo;
        return {
          ...c,
          status,
          updatedAt: new Date().toISOString(),
          resolutionNotes: resolutionNotes !== undefined ? resolutionNotes : c.resolutionNotes,
          assignedTo: assignedTo !== undefined ? assignedTo : c.assignedTo,
          resolvedAt: status === 'resolved' ? new Date().toISOString() : c.resolvedAt,
        };
      }
      return c;
    });

    setComplaints(updated);
    StorageService.saveComplaints(updated);

    if (affectedStudentId) {
      addNotification({
        userId: affectedStudentId,
        title: `Complaint ${refNo} Status: ${status.toUpperCase()}`,
        message: resolutionNotes ? `Update: "${resolutionNotes}"` : `Your complaint has been updated to ${status}.`,
        type: status === 'resolved' ? 'success' : 'info',
        link: '#complaints',
      });
    }
  };

  // MESS OPERATIONS
  const updateMessMenu = (menuId: string, updates: Partial<DailyMessMenu>) => {
    const updated = messMenus.map(m => (m.id === menuId ? { ...m, ...updates } : m));
    setMessMenus(updated);
    StorageService.saveMessMenus(updated);
  };

  const addMessFeedback = (data: {
    studentId: string;
    studentName: string;
    mealType: MealType;
    rating: number;
    comment: string;
    foodQualityRating: number;
    hygieneRating: number;
  }) => {
    const newFeedback: MessFeedback = {
      id: 'fb-' + Date.now(),
      studentId: data.studentId,
      studentName: data.studentName,
      mealType: data.mealType,
      date: new Date().toISOString().slice(0, 10),
      rating: data.rating,
      comment: data.comment,
      foodQualityRating: data.foodQualityRating,
      hygieneRating: data.hygieneRating,
      createdAt: new Date().toISOString(),
    };

    const updated = [newFeedback, ...messFeedback];
    setMessFeedback(updated);
    StorageService.saveMessFeedback(updated);
  };

  // ATTENDANCE & GATE PASSES
  const markAttendance = (studentId: string, status: AttendanceRecord['status'], remarks?: string) => {
    const today = new Date().toISOString().slice(0, 10);
    const existingIdx = attendance.findIndex(a => a.studentId === studentId && a.date === today);

    const user = StorageService.getUsers().find(u => u.id === studentId);
    const studentName = user?.name || 'Student';
    const roomNumber = user?.roomNumber || 'N/A';
    const hostelId = user?.hostelId || 'h-1';

    let updated: AttendanceRecord[];
    if (existingIdx >= 0) {
      updated = [...attendance];
      updated[existingIdx] = {
        ...updated[existingIdx],
        status,
        remarks: remarks || updated[existingIdx].remarks,
        entryTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
    } else {
      const newRec: AttendanceRecord = {
        id: 'att-' + Date.now(),
        studentId,
        studentName,
        roomNumber,
        hostelId,
        date: today,
        status,
        entryTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        remarks,
      };
      updated = [newRec, ...attendance];
    }

    setAttendance(updated);
    StorageService.saveAttendance(updated);
  };

  const requestGatePass = (data: {
    studentId: string;
    studentName: string;
    roomNumber: string;
    hostelName: string;
    reason: string;
    outTime: string;
    expectedInTime: string;
  }): GatePassLog => {
    const newPass: GatePassLog = {
      id: 'gp-' + Date.now(),
      studentId: data.studentId,
      studentName: data.studentName,
      roomNumber: data.roomNumber,
      hostelName: data.hostelName,
      reason: data.reason,
      outTime: data.outTime,
      expectedInTime: data.expectedInTime,
      isLate: false,
      status: 'approved',
    };

    const updated = [newPass, ...gatePasses];
    setGatePasses(updated);
    StorageService.saveGatePasses(updated);
    return newPass;
  };

  const updateGatePassStatus = (id: string, status: GatePassLog['status'], actualInTime?: string) => {
    const updated = gatePasses.map(gp => {
      if (gp.id === id) {
        const isLate = actualInTime ? actualInTime > gp.expectedInTime : gp.isLate;
        return {
          ...gp,
          status,
          actualInTime: actualInTime || gp.actualInTime,
          isLate,
        };
      }
      return gp;
    });
    setGatePasses(updated);
    StorageService.saveGatePasses(updated);
  };

  // FEES & PAYMENTS
  const recordDemoPayment = (data: {
    studentId: string;
    studentName: string;
    roomNumber: string;
    amount: number;
    paymentMethod: 'UPI' | 'NetBanking' | 'Card' | 'Cash (Office)';
    breakdown?: { roomRent: number; messCharges: number; utilities: number };
  }): PaymentTransaction => {
    const newPayment: PaymentTransaction = {
      id: 'pay-' + Date.now(),
      transactionRef: `TXN-${Math.floor(100000000 + Math.random() * 900000000)}`,
      receiptNumber: `REC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      studentId: data.studentId,
      studentName: data.studentName,
      roomNumber: data.roomNumber,
      amount: data.amount,
      paymentMethod: data.paymentMethod,
      paidAt: new Date().toISOString(),
      status: 'success',
      breakdown: data.breakdown || {
        roomRent: Math.round(data.amount * 0.45),
        messCharges: Math.round(data.amount * 0.4),
        utilities: Math.round(data.amount * 0.15),
      },
    };

    const updated = [newPayment, ...payments];
    setPayments(updated);
    StorageService.savePayments(updated);

    addNotification({
      userId: data.studentId,
      title: 'Payment Successful',
      message: `Your payment of ₹${data.amount.toLocaleString()} was processed. Receipt: #${newPayment.receiptNumber}.`,
      type: 'success',
      link: '#fees',
    });

    return newPayment;
  };

  const updateFeeStructure = (updates: Partial<FeeStructure>) => {
    const updated = { ...feeStructure, ...updates };
    setFeeStructure(updated);
    StorageService.saveFeeStructure(updated);
  };

  // ANNOUNCEMENTS
  const addAnnouncement = (data: Omit<Announcement, 'id' | 'publishedAt'>): Announcement => {
    const newAnn: Announcement = {
      ...data,
      id: 'ann-' + Date.now(),
      publishedAt: new Date().toISOString(),
    };
    const updated = [newAnn, ...announcements];
    setAnnouncements(updated);
    StorageService.saveAnnouncements(updated);
    return newAnn;
  };

  const deleteAnnouncement = (id: string) => {
    const updated = announcements.filter(a => a.id !== id);
    setAnnouncements(updated);
    StorageService.saveAnnouncements(updated);
  };

  // EVENTS
  const registerForEvent = (eventId: string, studentId: string) => {
    const event = events.find(e => e.id === eventId);
    if (!event) return { success: false, message: 'Event not found.' };

    if (event.registeredStudentIds.includes(studentId)) {
      return { success: false, message: 'You are already registered for this event.' };
    }

    if (event.registeredStudentIds.length >= event.maxParticipants) {
      return { success: false, message: 'Registration full. Maximum capacity reached.' };
    }

    const updatedEvents = events.map(e => {
      if (e.id === eventId) {
        return {
          ...e,
          registeredStudentIds: [...e.registeredStudentIds, studentId],
        };
      }
      return e;
    });

    setEvents(updatedEvents);
    StorageService.saveEvents(updatedEvents);

    addNotification({
      userId: studentId,
      title: 'Event Registration Confirmed',
      message: `You are booked for "${event.title}" on ${event.date}.`,
      type: 'success',
      link: '#events',
    });

    return { success: true, message: `Successfully registered for ${event.title}!` };
  };

  const cancelEventRegistration = (eventId: string, studentId: string) => {
    const updatedEvents = events.map(e => {
      if (e.id === eventId) {
        return {
          ...e,
          registeredStudentIds: e.registeredStudentIds.filter(id => id !== studentId),
        };
      }
      return e;
    });
    setEvents(updatedEvents);
    StorageService.saveEvents(updatedEvents);
  };

  const addEvent = (eventData: Omit<HostelEvent, 'id' | 'registeredStudentIds'>): HostelEvent => {
    const newEvent: HostelEvent = {
      ...eventData,
      id: 'evt-' + Date.now(),
      registeredStudentIds: [],
    };
    const updated = [newEvent, ...events];
    setEvents(updated);
    StorageService.saveEvents(updated);
    return newEvent;
  };

  // NOTIFICATIONS
  const markNotificationRead = (id: string) => {
    const updated = notifications.map(n => (n.id === id ? { ...n, read: true } : n));
    setNotifications(updated);
    StorageService.saveNotifications(updated);
  };

  const markAllNotificationsRead = (userId: string) => {
    const updated = notifications.map(n => (n.userId === userId ? { ...n, read: true } : n));
    setNotifications(updated);
    StorageService.saveNotifications(updated);
  };

  const addNotification = (notif: Omit<NotificationItem, 'id' | 'createdAt' | 'read'>) => {
    const newNotif: NotificationItem = {
      ...notif,
      id: 'notif-' + Date.now(),
      read: false,
      createdAt: new Date().toISOString(),
    };
    const updated = [newNotif, ...notifications];
    setNotifications(updated);
    StorageService.saveNotifications(updated);
  };

  const resetAllData = () => {
    StorageService.resetAllData();
    loadData();
  };

  return (
    <HostelContext.Provider
      value={{
        hostels,
        rooms,
        complaints,
        messMenus,
        messFeedback,
        attendance,
        gatePasses,
        feeStructure,
        payments,
        announcements,
        events,
        notifications,
        addRoom,
        updateRoom,
        allocateBed,
        deallocateBed,
        addComplaint,
        updateComplaintStatus,
        updateMessMenu,
        addMessFeedback,
        markAttendance,
        requestGatePass,
        updateGatePassStatus,
        recordDemoPayment,
        updateFeeStructure,
        addAnnouncement,
        deleteAnnouncement,
        registerForEvent,
        cancelEventRegistration,
        addEvent,
        markNotificationRead,
        markAllNotificationsRead,
        addNotification,
        resetAllData,
      }}
    >
      {children}
    </HostelContext.Provider>
  );
};

export const useHostel = () => {
  const ctx = useContext(HostelContext);
  if (!ctx) throw new Error('useHostel must be used within HostelProvider');
  return ctx;
};
