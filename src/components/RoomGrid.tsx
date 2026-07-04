import React, { useState } from 'react';
import { useApp, Room } from '../context/AppContext';
import { Grid, Eye, Cpu, Zap, ChevronRight } from 'lucide-react';

export default function RoomGrid() {
  const { rooms, appliances } = useApp();
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const getAppliancesInRoom = (roomName: string) => {
    return appliances.filter(app => app.room === roomName);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex items-center gap-2">
        <Grid className="w-5 h-5 text-brand-blue-500" />
        <h2 className="text-lg font-outfit font-bold text-slate-800 dark:text-white">Household Room Allocation</h2>
      </div>

      {/* Grid of Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {rooms.map((room) => (
          <div
            key={room.id}
            className="glass-card rounded-[24px] p-5 hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
          >
            {/* Header info */}
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-3xl p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 shadow-sm border border-slate-100 dark:border-slate-800/40">
                  {room.icon}
                </span>
                {room.activeCount > 0 ? (
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-brand-cyan-500/10 text-brand-cyan-600 dark:text-brand-cyan-400 border border-brand-cyan-400/20 animate-pulse">
                    {room.activeCount} Active
                  </span>
                ) : (
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500">
                    Inactive
                  </span>
                )}
              </div>

              <h3 className="font-outfit font-bold text-base text-slate-800 dark:text-white mb-3">
                {room.name}
              </h3>

              <div className="space-y-2.5 text-xs pb-4 border-b border-slate-100 dark:border-slate-800/60">
                <div className="flex items-center justify-between text-slate-450 dark:text-slate-400 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-brand-blue-500" />
                    Bound Devices
                  </span>
                  <span>{room.deviceCount}</span>
                </div>
                <div className="flex items-center justify-between text-slate-450 dark:text-slate-400 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-brand-emerald-500" />
                    Today\'s Load (Est)
                  </span>
                  <span className="font-mono">{room.energyUsage.toFixed(2)} kWh</span>
                </div>
              </div>
            </div>

            {/* Quick View Button */}
            <button
              onClick={() => setSelectedRoom(room)}
              className="mt-4 w-full flex items-center justify-center gap-1.5 py-2.5 bg-slate-55 bg-slate-50 dark:bg-slate-800/40 text-slate-650 dark:text-slate-350 hover:bg-brand-blue-500 hover:text-white dark:hover:bg-brand-blue-600 hover:shadow-md hover:shadow-brand-blue-500/15 rounded-xl text-xs font-bold transition-all duration-200"
            >
              Quick View
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Room Details Modal */}
      {selectedRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 dark:bg-black/60 backdrop-blur-sm">
          <div className="glass-card rounded-[28px] max-w-md w-full p-6 relative overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors">
            {/* Close button top right */}
            
            <div className="flex items-center gap-3 mb-6">
              <span className="text-4xl">{selectedRoom.icon}</span>
              <div>
                <h3 className="font-outfit font-extrabold text-lg text-slate-800 dark:text-white">{selectedRoom.name}</h3>
                <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">Room Allocation Details</p>
              </div>
            </div>

            {/* Appliances list */}
            <div className="space-y-3.5">
              <h4 className="text-xs font-outfit font-bold text-slate-450 dark:text-slate-400 uppercase tracking-widest">
                Connected Hardware Devices ({getAppliancesInRoom(selectedRoom.name).length})
              </h4>
              
              {getAppliancesInRoom(selectedRoom.name).length === 0 ? (
                <p className="text-xs text-slate-400 dark:text-slate-500 italic py-4">No connected appliance nodes configured in this room.</p>
              ) : (
                <div className="space-y-2 max-h-60 overflow-y-auto no-scrollbar">
                  {getAppliancesInRoom(selectedRoom.name).map((app) => (
                    <div 
                      key={app.id} 
                      className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200/40 dark:border-slate-800/60 flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-lg">{app.icon}</span>
                        <div>
                          <p className="font-bold text-slate-800 dark:text-slate-200">{app.name}</p>
                          <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold">{app.nominalPower}W Rating</p>
                        </div>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                        app.isOn 
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/10' 
                          : 'bg-slate-100 dark:bg-slate-850 text-slate-400 dark:text-slate-500'
                      }`}>
                        {app.isOn ? 'ON' : 'OFF'}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => setSelectedRoom(null)}
                className="px-5 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-650 dark:text-slate-300 rounded-xl font-bold font-outfit text-xs hover:bg-slate-200 dark:hover:bg-slate-750 transition"
              >
                Close Room Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
