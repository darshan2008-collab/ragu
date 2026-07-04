import React, { useState } from 'react';
import { useApp, Appliance } from '../context/AppContext';
import { Power, Info, Settings, Clock, HelpCircle } from 'lucide-react';

export default function ApplianceGrid() {
  const { appliances, toggleAppliance } = useApp();
  const [selectedApp, setSelectedApp] = useState<Appliance | null>(null);

  return (
    <div className="space-y-6">
      {/* Section Title */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">🔌</span>
          <h2 className="text-lg font-outfit font-bold text-slate-800 dark:text-white">Household Appliance Telemetry</h2>
        </div>
        <span className="text-xs text-slate-400 dark:text-slate-500 font-semibold bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full">
          Total Appliances: {appliances.length}
        </span>
      </div>

      {/* Grid of Appliance Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {appliances.map((app) => (
          <div
            key={app.id}
            className={`glass-card rounded-[24px] p-5 border transition-all duration-300 relative overflow-hidden flex flex-col justify-between group ${
              app.isOn 
                ? 'border-brand-blue-500/20 dark:border-brand-cyan-400/20 shadow-md shadow-brand-blue-500/5 glow-blue bg-gradient-to-b from-white to-brand-blue-500/5 dark:from-slate-900 dark:to-brand-blue-900/10'
                : 'border-slate-200/60 dark:border-slate-800/40 hover:border-slate-350 dark:hover:border-slate-700'
            }`}
          >
            {/* Upper Info Row */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-sm transition-all duration-300 ${
                  app.isOn
                    ? 'bg-brand-blue-500 text-white scale-110'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:scale-105'
                }`}>
                  {app.icon}
                </div>
                <div>
                  <h3 className="font-outfit font-bold text-sm text-slate-800 dark:text-white group-hover:text-brand-blue-600 dark:group-hover:text-brand-cyan-400 transition-colors">
                    {app.name}
                  </h3>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">{app.room}</p>
                </div>
              </div>

              {/* Power Button Toggle */}
              <button
                disabled={!app.isOnline}
                onClick={() => toggleAppliance(app.id)}
                className={`p-2.5 rounded-xl border transition-all duration-350 ${
                  !app.isOnline
                    ? 'bg-slate-100/50 dark:bg-slate-800/40 text-slate-350 dark:text-slate-600 border-slate-200/20 dark:border-slate-800 cursor-not-allowed'
                    : app.isOn
                      ? 'bg-emerald-500 text-white border-emerald-450 hover:bg-emerald-600 shadow-md shadow-emerald-500/20'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border-slate-200/50 dark:border-slate-700/60 hover:text-rose-500 dark:hover:text-rose-400 hover:bg-rose-500/5 hover:border-rose-500/20'
                }`}
                title={!app.isOnline ? 'ESP32 Node Offline' : app.isOn ? 'Turn Appliance OFF' : 'Turn Appliance ON'}
              >
                <Power className="w-4 h-4" />
              </button>
            </div>

            {/* Spec parameters */}
            <div className="my-5 grid grid-cols-2 gap-3 text-xs border-y border-slate-100/60 dark:border-slate-800/40 py-3.5">
              <div>
                <p className="text-[9px] text-slate-450 dark:text-slate-500 font-bold uppercase tracking-wider">Voltage</p>
                <p className="font-mono font-bold text-slate-700 dark:text-slate-300 mt-0.5">
                  {app.isOn ? `${app.voltage} V` : '0 V'}
                </p>
              </div>
              <div>
                <p className="text-[9px] text-slate-450 dark:text-slate-500 font-bold uppercase tracking-wider">Current</p>
                <p className="font-mono font-bold text-slate-700 dark:text-slate-300 mt-0.5">
                  {app.isOn ? `${app.current} A` : '0 A'}
                </p>
              </div>
              <div>
                <p className="text-[9px] text-slate-450 dark:text-slate-500 font-bold uppercase tracking-wider">Power Draw</p>
                <p className="font-mono font-bold text-slate-700 dark:text-slate-300 mt-0.5">
                  {app.isOn ? `${app.power} W` : '0 W'}
                </p>
              </div>
              <div>
                <p className="text-[9px] text-slate-450 dark:text-slate-500 font-bold uppercase tracking-wider">Used Today</p>
                <p className="font-mono font-bold text-slate-700 dark:text-slate-300 mt-0.5">
                  {app.energyToday.toFixed(3)} kWh
                </p>
              </div>
            </div>

            {/* Footer card metrics */}
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1 text-[10px] text-slate-400 dark:text-slate-500 font-semibold">
                <Clock className="w-3.5 h-3.5" />
                {app.lastUpdated}
              </span>
              <button 
                onClick={() => setSelectedApp(app)}
                className="text-[10px] font-bold text-brand-blue-600 dark:text-brand-cyan-400 hover:underline flex items-center gap-0.5"
              >
                View Details
                <Info className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Appliance Detail Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 dark:bg-black/60 backdrop-blur-sm">
          <div className="glass-card rounded-[28px] max-w-md w-full p-6 relative overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors">
            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-blue-500/10 text-brand-blue-500 flex items-center justify-center text-2xl">
                {selectedApp.icon}
              </div>
              <div>
                <h3 className="font-outfit font-extrabold text-lg text-slate-800 dark:text-white">{selectedApp.name}</h3>
                <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">{selectedApp.room}</p>
              </div>
            </div>

            {/* Specs Summary */}
            <div className="space-y-3.5 bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-200/40 dark:border-slate-800/60 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-450 dark:text-slate-400 font-semibold">ESP Controller Bind</span>
                <span className="font-mono text-slate-800 dark:text-slate-200 font-bold">ESP32-NODE-{(selectedApp.id).toUpperCase()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-450 dark:text-slate-400 font-semibold">Nominal Wattage Rating</span>
                <span className="font-mono text-slate-800 dark:text-slate-200 font-bold">{selectedApp.nominalPower} W</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-450 dark:text-slate-400 font-semibold">Telemetry Feed Status</span>
                <span className={`font-bold ${selectedApp.isOn ? 'text-emerald-500' : 'text-slate-400 dark:text-slate-500'}`}>
                  {selectedApp.isOn ? '🟢 Streaming Live' : '⚪ Standby / Suspended'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-450 dark:text-slate-400 font-semibold">Cumulative Daily Carbon Offset</span>
                <span className="font-mono text-slate-850 dark:text-slate-200 font-bold">{(selectedApp.energyToday * 0.85).toFixed(2)} lbs CO₂</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setSelectedApp(null)}
                className="px-5 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-650 dark:text-slate-300 rounded-xl font-bold font-outfit text-xs hover:bg-slate-200 dark:hover:bg-slate-750 transition"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
