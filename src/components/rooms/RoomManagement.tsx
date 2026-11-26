import React, { useState } from 'react';
import {
  BedDouble,
  Plus,
  Filter,
  CheckCircle2,
  AlertTriangle,
  Wrench,
  UserCheck,
  UserX,
  X,
  Building2,
  Search,
  Sparkles,
  Info
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useHostel } from '../../context/HostelContext';
import { Room, RoomStatus, RoomType } from '../../types';

export const RoomManagement: React.FC = () => {
  const { role, currentUser, users } = useAuth();
  const {
    rooms,
    hostels,
    allocateBed,
    deallocateBed,
    addRoom,
    updateRoom,
  } = useHostel();

  // Filters
  const [selectedHostelId, setSelectedHostelId] = useState<string>('all');
  const [selectedFloor, setSelectedFloor] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals
  const [viewRoom, setViewRoom] = useState<Room | null>(null);
  const [allocateModalRoom, setAllocateModalRoom] = useState<Room | null>(null);
  const [selectedBedNumber, setSelectedBedNumber] = useState<number>(1);
  const [selectedStudentId, setSelectedStudentId] = useState<string>('');
  const [customStudentName, setCustomStudentName] = useState<string>('');
  const [allocationAlert, setAllocationAlert] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Add Room Modal
  const [isAddRoomOpen, setIsAddRoomOpen] = useState(false);
  const [newRoomHostelId, setNewRoomHostelId] = useState(hostels[0]?.id || 'h-1');
  const [newRoomNumber, setNewRoomNumber] = useState('');
  const [newRoomFloor, setNewRoomFloor] = useState(1);
  const [newRoomType, setNewRoomType] = useState<RoomType>('double');
  const [newRoomRent, setNewRoomRent] = useState(4800);
  const [newRoomAmenities, setNewRoomAmenities] = useState('Wi-Fi 6, Study Desks, Wardrobes');
  const [addRoomAlert, setAddRoomAlert] = useState<string | null>(null);

  const canManage = role === 'admin' || role === 'warden';

  // Filter rooms
  const filteredRooms = rooms.filter(r => {
    if (selectedHostelId !== 'all' && r.hostelId !== selectedHostelId) return false;
    if (selectedFloor !== 'all' && r.floor.toString() !== selectedFloor) return false;
    if (selectedStatus !== 'all' && r.status !== selectedStatus) return false;
    if (searchQuery && !r.roomNumber.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  // Calculate status counts
  const totalBeds = rooms.reduce((sum, r) => sum + r.capacity, 0);
  const occupiedBeds = rooms.reduce((sum, r) => sum + r.occupiedBeds, 0);
  const availableBeds = totalBeds - occupiedBeds;

  const statusColorMap: Record<RoomStatus, { border: string; bg: string; text: string; badge: string; label: string }> = {
    available: {
      border: 'border-emerald-400 dark:border-emerald-600',
      bg: 'bg-emerald-50/70 hover:bg-emerald-100/80 dark:bg-emerald-950/40 dark:hover:bg-emerald-900/60',
      text: 'text-emerald-700 dark:text-emerald-300',
      badge: 'bg-emerald-500 text-white',
      label: 'Available',
    },
    occupied: {
      border: 'border-blue-400 dark:border-blue-600',
      bg: 'bg-blue-50/70 hover:bg-blue-100/80 dark:bg-blue-950/40 dark:hover:bg-blue-900/60',
      text: 'text-blue-700 dark:text-blue-300',
      badge: 'bg-blue-600 text-white',
      label: 'Occupied',
    },
    partially_occupied: {
      border: 'border-amber-400 dark:border-amber-600',
      bg: 'bg-amber-50/70 hover:bg-amber-100/80 dark:bg-amber-950/40 dark:hover:bg-amber-900/60',
      text: 'text-amber-700 dark:text-amber-300',
      badge: 'bg-amber-500 text-white',
      label: 'Partially Occupied',
    },
    maintenance: {
      border: 'border-rose-400 dark:border-rose-600',
      bg: 'bg-rose-50/70 hover:bg-rose-100/80 dark:bg-rose-950/40 dark:hover:bg-rose-900/60',
      text: 'text-rose-700 dark:text-rose-300',
      badge: 'bg-rose-600 text-white',
      label: 'Maintenance',
    },
  };

  const handleAllocateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAllocationAlert(null);
    if (!allocateModalRoom) return;

    let targetStudentName = customStudentName;
    let targetStudentId = selectedStudentId;

    if (selectedStudentId) {
      const foundUser = users.find(u => u.id === selectedStudentId);
      if (foundUser) {
        targetStudentName = foundUser.name;
      }
    }

    if (!targetStudentName.trim()) {
      setAllocationAlert({ type: 'error', text: 'Please select a student or enter a name.' });
      return;
    }

    if (!targetStudentId) {
      targetStudentId = 'stu-' + Date.now();
    }

    const res = allocateBed(
      allocateModalRoom.id,
      selectedBedNumber,
      targetStudentId,
      targetStudentName
    );

    if (res.success) {
      setAllocationAlert({ type: 'success', text: res.message });
      // Update local view room if open
      const refreshed = rooms.find(r => r.id === allocateModalRoom.id);
      if (refreshed) {
        setAllocateModalRoom(refreshed);
      }
    } else {
      setAllocationAlert({ type: 'error', text: res.message });
    }
  };

  const handleDeallocate = (roomId: string, bedNumber: number) => {
    const res = deallocateBed(roomId, bedNumber);
    if (res.success) {
      const refreshed = rooms.find(r => r.id === roomId);
      if (refreshed) {
        if (viewRoom?.id === roomId) setViewRoom(refreshed);
        if (allocateModalRoom?.id === roomId) setAllocateModalRoom(refreshed);
      }
    }
  };

  const handleCreateRoom = (e: React.FormEvent) => {
    e.preventDefault();
    setAddRoomAlert(null);

    const selectedHostel = hostels.find(h => h.id === newRoomHostelId);
    if (!selectedHostel) return;

    const capacityMap: Record<RoomType, number> = {
      single: 1,
      double: 2,
      triple: 3,
      quad: 4,
    };

    const res = addRoom({
      hostelId: newRoomHostelId,
      hostelName: selectedHostel.name,
      floor: Number(newRoomFloor),
      roomNumber: newRoomNumber.toUpperCase().trim(),
      type: newRoomType,
      bedCount: capacityMap[newRoomType],
      monthlyRent: Number(newRoomRent),
      amenities: newRoomAmenities.split(',').map(s => s.trim()).filter(Boolean),
    });

    if (res.success) {
      setIsAddRoomOpen(false);
      setNewRoomNumber('');
    } else {
      setAddRoomAlert(res.message);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Overview */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <BedDouble className="w-6 h-6 text-brand-600" />
            <span>Room Allocation & Visual Availability Matrix</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time visual room state, bed vacancy tracking, and double-allocation prevention engine
          </p>
        </div>

        {canManage && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsAddRoomOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs shadow-md shadow-blue-500/25 flex items-center gap-1.5 transition-transform active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Room</span>
            </button>
          </div>
        )}
      </div>

      {/* Visual Color Status Legend & Quick Bed Counter */}
      <div className="p-4 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4 text-xs font-bold">
          <span className="text-slate-500 uppercase text-[10px] tracking-wider">Status Legend:</span>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-emerald-500 shadow-sm" />
            <span className="text-slate-700 dark:text-slate-200">Green: Available</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-blue-600 shadow-sm" />
            <span className="text-slate-700 dark:text-slate-200">Blue: Occupied</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-amber-500 shadow-sm" />
            <span className="text-slate-700 dark:text-slate-200">Orange: Partially Occupied</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-600 shadow-sm" />
            <span className="text-slate-700 dark:text-slate-200">Red: Maintenance</span>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="px-3 py-1 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-extrabold">
            {availableBeds} Beds Vacant
          </span>
          <span className="px-3 py-1 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 font-extrabold">
            {occupiedBeds} Beds Taken
          </span>
          <span className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
            Total {totalBeds} Beds
          </span>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Hostel Selector */}
        <div>
          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
            Hostel Building
          </label>
          <select
            value={selectedHostelId}
            onChange={e => setSelectedHostelId(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-brand-500 focus:outline-none"
          >
            <option value="all">All Hostels ({hostels.length})</option>
            {hostels.map(h => (
              <option key={h.id} value={h.id}>
                {h.name}
              </option>
            ))}
          </select>
        </div>

        {/* Floor Filter */}
        <div>
          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
            Floor Level
          </label>
          <select
            value={selectedFloor}
            onChange={e => setSelectedFloor(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-brand-500 focus:outline-none"
          >
            <option value="all">All Floors</option>
            <option value="1">Floor 1</option>
            <option value="2">Floor 2</option>
            <option value="3">Floor 3</option>
            <option value="4">Floor 4</option>
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
            Availability Status
          </label>
          <select
            value={selectedStatus}
            onChange={e => setSelectedStatus(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-brand-500 focus:outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="available">Available (Green)</option>
            <option value="occupied">Occupied (Blue)</option>
            <option value="partially_occupied">Partially Occupied (Orange)</option>
            <option value="maintenance">Maintenance (Red)</option>
          </select>
        </div>

        {/* Search Room */}
        <div>
          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
            Search Room Number
          </label>
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="e.g. B-204"
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-brand-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Visual Room Grid Display */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredRooms.map(room => {
          const cfg = statusColorMap[room.status];
          const isMyRoom = currentUser?.roomId === room.id || currentUser?.roomNumber === room.roomNumber;

          return (
            <div
              key={room.id}
              onClick={() => setViewRoom(room)}
              className={`p-4 rounded-3xl border-2 ${cfg.border} ${cfg.bg} cursor-pointer transition-all hover:scale-[1.02] shadow-sm flex flex-col justify-between relative group`}
            >
              {isMyRoom && (
                <div className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full bg-brand-600 text-white text-[9px] font-extrabold uppercase shadow-sm">
                  My Room
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Floor {room.floor}
                  </span>
                  <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${cfg.badge}`}>
                    {cfg.label}
                  </span>
                </div>

                <div className="flex items-baseline justify-between">
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    {room.roomNumber}
                  </h3>
                  <span className="text-xs font-semibold text-slate-500 capitalize">
                    {room.type}
                  </span>
                </div>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {room.hostelName}
                </p>

                {/* Bed Occupancy Slots Visualizer */}
                <div className="mt-3 grid grid-cols-4 gap-1.5">
                  {room.beds.map(bed => (
                    <div
                      key={bed.id}
                      title={bed.isOccupied ? `Occupied by ${bed.studentName}` : 'Bed Available'}
                      className={`h-5 rounded-md flex items-center justify-center text-[10px] font-bold transition-colors ${
                        bed.isOccupied
                          ? 'bg-blue-600 text-white shadow-inner'
                          : room.status === 'maintenance'
                          ? 'bg-rose-300 dark:bg-rose-900 text-rose-800 dark:text-rose-200'
                          : 'bg-emerald-200 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200'
                      }`}
                    >
                      B{bed.bedNumber}
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Card Actions */}
              <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                  {room.occupiedBeds} / {room.capacity} Beds
                </span>

                <div className="flex items-center gap-1.5">
                  {canManage && (
                    <button
                      type="button"
                      onClick={e => {
                        e.stopPropagation();
                        setAllocateModalRoom(room);
                        setAllocationAlert(null);
                      }}
                      className="px-2 py-1 rounded-lg bg-white dark:bg-slate-800 text-[11px] font-bold text-brand-600 dark:text-brand-400 hover:bg-brand-50 shadow-sm border border-slate-200 dark:border-slate-700"
                    >
                      Allocate
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={e => {
                      e.stopPropagation();
                      setViewRoom(room);
                    }}
                    className="text-[11px] font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white"
                  >
                    Details →
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredRooms.length === 0 && (
        <div className="py-16 text-center rounded-3xl glass-card border border-slate-200 dark:border-slate-800 text-slate-400 text-xs">
          No rooms match your filter criteria.
        </div>
      )}

      {/* VIEW ROOM DETAILS MODAL */}
      {viewRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-lg rounded-3xl glass-card shadow-2xl p-6 border border-slate-200 dark:border-slate-700 overflow-hidden">
            <button
              type="button"
              onClick={() => setViewRoom(null)}
              className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-extrabold text-lg">
                {viewRoom.roomNumber}
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Room {viewRoom.roomNumber} Details
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {viewRoom.hostelName} • Floor {viewRoom.floor} • {viewRoom.type.toUpperCase()} Occupancy
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Status and Rent Pill */}
              <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Status</span>
                  <span className="font-extrabold text-slate-800 dark:text-slate-200 capitalize">
                    {viewRoom.status.replace('_', ' ')}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Monthly Rent</span>
                  <span className="font-extrabold text-slate-800 dark:text-slate-200">
                    ₹{viewRoom.monthlyRent.toLocaleString('en-IN')}/mo
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Capacity</span>
                  <span className="font-extrabold text-slate-800 dark:text-slate-200">
                    {viewRoom.occupiedBeds} / {viewRoom.capacity} Beds
                  </span>
                </div>
              </div>

              {/* Bed by Bed Breakdown */}
              <div>
                <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                  Bed Allocations
                </h4>
                <div className="space-y-2">
                  {viewRoom.beds.map(bed => (
                    <div
                      key={bed.id}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-6 h-6 rounded-md bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center font-bold text-[10px]">
                          #{bed.bedNumber}
                        </span>
                        <div>
                          {bed.isOccupied ? (
                            <div>
                              <span className="font-bold text-slate-900 dark:text-white">
                                {bed.studentName}
                              </span>
                              <span className="block text-[10px] text-slate-400">
                                Allocated Resident
                              </span>
                            </div>
                          ) : (
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                              ✓ Vacant Bed Available
                            </span>
                          )}
                        </div>
                      </div>

                      {canManage && bed.isOccupied && (
                        <button
                          type="button"
                          onClick={() => handleDeallocate(viewRoom.id, bed.bedNumber)}
                          className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-950 dark:text-rose-300 text-[11px] font-bold transition-colors"
                        >
                          Deallocate
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div>
                <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                  Amenities
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {viewRoom.amenities.map((a, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-medium border border-blue-200 dark:border-blue-800"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>

              {/* Status Switcher for Warden/Admin */}
              {canManage && (
                <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1.5">
                    Toggle Maintenance State:
                  </label>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        updateRoom(viewRoom.id, { status: 'available' });
                        setViewRoom(prev => prev ? { ...prev, status: 'available' } : null);
                      }}
                      className="px-3 py-1.5 text-xs font-bold rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 hover:bg-emerald-200"
                    >
                      Set Active
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        updateRoom(viewRoom.id, { status: 'maintenance' });
                        setViewRoom(prev => prev ? { ...prev, status: 'maintenance' } : null);
                      }}
                      className="px-3 py-1.5 text-xs font-bold rounded-xl bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 hover:bg-rose-200 flex items-center gap-1"
                    >
                      <Wrench className="w-3.5 h-3.5" />
                      Mark Maintenance
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ALLOCATE BED MODAL (STRICT ANTI-DOUBLE ALLOCATION) */}
      {allocateModalRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-md rounded-3xl glass-card shadow-2xl p-6 border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => { setAllocateModalRoom(null); setAllocationAlert(null); }}
              className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center mx-auto mb-2 shadow-md">
                <UserCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Allocate Bed in Room {allocateModalRoom.roomNumber}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {allocateModalRoom.hostelName} • Anti-Double Allocation Active
              </p>
            </div>

            {allocationAlert && (
              <div
                className={`p-3 rounded-xl text-xs font-medium mb-4 flex items-center gap-2 ${
                  allocationAlert.type === 'success'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-rose-50 text-rose-800 border border-rose-200 dark:bg-rose-950 dark:text-rose-300'
                }`}
              >
                {allocationAlert.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                ) : (
                  <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                )}
                <span>{allocationAlert.text}</span>
              </div>
            )}

            <form onSubmit={handleAllocateSubmit} className="space-y-4">
              {/* Select Bed Number */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Select Bed Number
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {allocateModalRoom.beds.map(b => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setSelectedBedNumber(b.bedNumber)}
                      className={`p-2 rounded-xl text-xs font-bold border transition-all ${
                        selectedBedNumber === b.bedNumber
                          ? 'border-brand-600 bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300 ring-2 ring-brand-500/20'
                          : b.isOccupied
                          ? 'border-slate-200 bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500'
                          : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      Bed #{b.bedNumber}
                      <span className="block text-[9px] font-normal">
                        {b.isOccupied ? 'Occupied' : 'Vacant'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Select Existing Registered Student */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Select Registered Student (Or Enter Name Below)
                </label>
                <select
                  value={selectedStudentId}
                  onChange={e => {
                    setSelectedStudentId(e.target.value);
                    if (e.target.value) setCustomStudentName('');
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-brand-500 focus:outline-none"
                >
                  <option value="">-- Choose from Directory --</option>
                  {users
                    .filter(u => u.role === 'student')
                    .map(u => (
                      <option key={u.id} value={u.id}>
                        {u.name} ({u.studentId || u.email}) - Curr: {u.roomNumber || 'Unassigned'}
                      </option>
                    ))}
                </select>
              </div>

              {/* Or Custom Student Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Or Type Student Name Directly
                </label>
                <input
                  type="text"
                  value={customStudentName}
                  onChange={e => {
                    setCustomStudentName(e.target.value);
                    if (e.target.value) setSelectedStudentId('');
                  }}
                  placeholder="e.g. Siddharth Verma"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-brand-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs shadow-md shadow-blue-500/25 transition-transform active:scale-95"
              >
                Confirm Bed Allocation
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ADD NEW ROOM MODAL (FOR ADMIN) */}
      {isAddRoomOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-md rounded-3xl glass-card shadow-2xl p-6 border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setIsAddRoomOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1">
              Add New Hostel Room
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              Expand hostel inventory with configured bed slots
            </p>

            {addRoomAlert && (
              <div className="p-3 mb-3 rounded-xl bg-rose-50 text-rose-800 text-xs border border-rose-200">
                {addRoomAlert}
              </div>
            )}

            <form onSubmit={handleCreateRoom} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Hostel
                </label>
                <select
                  value={newRoomHostelId}
                  onChange={e => setNewRoomHostelId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                >
                  {hostels.map(h => (
                    <option key={h.id} value={h.id}>{h.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Room Number
                  </label>
                  <input
                    type="text"
                    required
                    value={newRoomNumber}
                    onChange={e => setNewRoomNumber(e.target.value)}
                    placeholder="e.g. B-401"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Floor Level
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={newRoomFloor}
                    onChange={e => setNewRoomFloor(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Room Type
                  </label>
                  <select
                    value={newRoomType}
                    onChange={e => setNewRoomType(e.target.value as RoomType)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    <option value="single">Single (1 Bed)</option>
                    <option value="double">Double (2 Beds)</option>
                    <option value="triple">Triple (3 Beds)</option>
                    <option value="quad">Quad (4 Beds)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Monthly Rent (INR)
                  </label>
                  <input
                    type="number"
                    value={newRoomRent}
                    onChange={e => setNewRoomRent(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Amenities (comma-separated)
                </label>
                <input
                  type="text"
                  value={newRoomAmenities}
                  onChange={e => setNewRoomAmenities(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/25"
              >
                Add Room to Grid
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
