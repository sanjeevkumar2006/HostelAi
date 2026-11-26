import React, { useState } from 'react';
import {
  Building2,
  Users,
  BedDouble,
  Shield,
  Phone,
  Mail,
  MapPin,
  Clock,
  Plus,
  X
} from 'lucide-react';
import { useHostel } from '../../context/HostelContext';
import { Hostel } from '../../types';

export const HostelManagement: React.FC = () => {
  const { hostels, rooms } = useHostel();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          <Building2 className="w-6 h-6 text-brand-600" />
          <span>Campus Hostels & Residential Buildings</span>
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Building profiles, assigned wardens, room distributions, and curfew configurations
        </p>
      </div>

      {/* Hostels Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {hostels.map(h => {
          const hostelRooms = rooms.filter(r => r.hostelId === h.id);
          const totalCapacity = hostelRooms.reduce((sum, r) => sum + r.capacity, 0) || h.totalCapacity;
          const occupied = hostelRooms.reduce((sum, r) => sum + r.occupiedBeds, 0) || h.currentOccupancy;
          const available = Math.max(0, totalCapacity - occupied);
          const occPct = totalCapacity > 0 ? Math.round((occupied / totalCapacity) * 100) : 0;

          return (
            <div
              key={h.id}
              className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 shadow-soft flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase font-mono font-bold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950 px-2 py-0.5 rounded">
                    {h.code}
                  </span>
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {h.gender}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {h.name}
                </h3>
                <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{h.address}</span>
                </p>

                {/* Capacity stats */}
                <div className="mt-4 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-850/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Occupancy:</span>
                    <span className="font-extrabold text-slate-900 dark:text-white">
                      {occupied} / {totalCapacity} Beds ({occPct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full"
                      style={{ width: `${Math.min(100, occPct)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-slate-400 pt-1">
                    <span>{hostelRooms.length} Rooms</span>
                    <span className="text-emerald-600 font-bold">{available} Beds Vacant</span>
                  </div>
                </div>

                {/* Warden Contact Card */}
                <div className="mt-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">
                    Designated Warden
                  </span>
                  <p className="font-bold text-slate-900 dark:text-white">
                    {h.wardenName}
                  </p>
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <Phone className="w-3 h-3 text-brand-600" />
                    <span>{h.wardenPhone}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <Clock className="w-3 h-3 text-amber-500" />
                    <span>Night Curfew: {h.curfewTime}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
