import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Cpu, Wifi, RefreshCw, Layers, Shield, Key } from 'lucide-react';

export default function ESP32Status() {
  const { espDevices, reconnectESP, esp32IPAddress, connectToRealESP32 } = useApp();
  const [ipInput, setIpInput] = useState(esp32IPAddress || '');

  const getSignalIcon = (rssi: number) => {
    if (rssi > -60) return '📶 (Strong)';
    if (rssi > -75) return '📶 (Moderate)';
    return '⚠️ (Weak Signal)';
  };

  const getBadgeClass = (status: string) => {
    switch (status) {
      case 'Connected':
        return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25';
      case 'Offline':
        return 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/25';
      default:
        return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/25';
    }
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Cpu className="w-5 h-5 text-brand-blue-500" />
          <h2 className="text-lg font-outfit font-bold text-slate-800 dark:text-white">ESP32 Hardware Node Manager</h2>
        </div>
        <span className="text-xs text-slate-450 dark:text-slate-500 font-bold bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full">
          Active Nodes: {espDevices.filter(d => d.status === 'Connected').length} / {espDevices.length}
        </span>
      </div>

      {/* Device Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {espDevices.map((dev) => (
          <div
            key={dev.id}
            className="glass-card rounded-[24px] p-6 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
          >
            {/* Header info */}
            <div>
              <div className="flex justify-between items-start mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-tr from-brand-blue-600 to-brand-cyan-500 rounded-2xl text-white flex items-center justify-center shadow-md shadow-brand-blue-500/15">
                    <Cpu className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-outfit font-bold text-sm text-slate-800 dark:text-white">
                      {dev.name}
                    </h3>
                    <p className="text-[9px] text-slate-400 dark:text-slate-500 font-bold tracking-widest font-mono uppercase">{dev.id}</p>
                  </div>
                </div>

                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${getBadgeClass(dev.status)}`}>
                  {dev.status === 'Connected' ? '🟢 Connected' : dev.status === 'Offline' ? '🔴 Offline' : '🟡 Connecting'}
                </span>
              </div>

              {/* Parameters list */}
              <div className="space-y-3.5 my-6 text-xs pb-4 border-b border-slate-100 dark:border-slate-800/60">
                <div className="flex items-center justify-between text-slate-450 dark:text-slate-400 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Wifi className="w-4 h-4 text-brand-blue-500" />
                    RSSI Signal
                  </span>
                  <span className="font-mono">{dev.status === 'Connected' ? `${dev.signalStrength} dBm` : '--'} <span className="text-[10px] text-slate-400">{dev.status === 'Connected' ? getSignalIcon(dev.signalStrength) : ''}</span></span>
                </div>
                <div className="flex items-center justify-between text-slate-450 dark:text-slate-400 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-brand-cyan-500" />
                    IP Assignment
                  </span>
                  <span className="font-mono">{dev.status === 'Connected' ? dev.ipAddress : 'Disconnected'}</span>
                </div>
                <div className="flex items-center justify-between text-slate-450 dark:text-slate-400 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Key className="w-4 h-4 text-amber-500" />
                    MAC Address
                  </span>
                  <span className="font-mono text-[11px]">{dev.macAddress}</span>
                </div>
                <div className="flex items-center justify-between text-slate-450 dark:text-slate-400 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Shield className="w-4 h-4 text-brand-emerald-500" />
                    Firmware Version
                  </span>
                  <span className="font-mono text-slate-700 dark:text-slate-350">{dev.firmwareVersion}</span>
                </div>
              </div>
            </div>

            {/* Reconnect / Restart Action */}
            <div className="flex items-center justify-between mt-2 pt-2">
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold">
                Telemetry: {dev.lastUpdated}
              </span>
              <button
                disabled={dev.status === 'Connecting'}
                onClick={() => reconnectESP(dev.id)}
                className="flex items-center gap-1.5 px-4.5 py-2 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-brand-blue-500 hover:text-white dark:hover:bg-brand-blue-650 hover:shadow-md hover:shadow-brand-blue-500/10 rounded-xl text-xs font-bold transition disabled:opacity-40"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${dev.status === 'Connecting' ? 'animate-spin' : ''}`} />
                {dev.status === 'Connecting' ? 'Connecting' : 'Reboot Node'}
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Physical Hardware Linker Card */}
      <div className="glass-card rounded-[28px] p-6 border border-slate-200/60 dark:border-slate-800/80 mt-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="font-outfit font-extrabold text-base text-slate-800 dark:text-white">
              Link Physical ESP32 Hardware
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Enter the IP address of your ESP32 board to stream raw line sensor telemetry directly over WebSockets.
            </p>
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto">
            <input
              type="text"
              value={ipInput}
              onChange={(e) => setIpInput(e.target.value)}
              placeholder="e.g. 192.168.1.145"
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-xs font-mono focus:ring-2 focus:ring-brand-blue-500/10 focus:outline-none w-full md:w-56"
            />
            <button
              onClick={() => connectToRealESP32(ipInput)}
              className="px-5 py-2.5 bg-brand-blue-500 hover:bg-brand-blue-600 text-white rounded-xl text-xs font-bold transition shadow-md shadow-brand-blue-500/10 flex-shrink-0"
            >
              Connect Board
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
