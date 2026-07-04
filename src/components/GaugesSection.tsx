import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Activity, Gauge, Flame, Zap } from 'lucide-react';

interface CircularGaugeProps {
  value: number | null;
  max: number;
  unit: string;
  title: string;
  color: string;
  icon: React.ElementType;
  status: 'Online' | 'Offline' | 'Waiting';
}

function CircularGauge({ value, max, unit, title, color, icon: Icon, status }: CircularGaugeProps) {
  const radius = 55;
  const stroke = 8;
  const normalizedValue = value !== null ? Math.min(Math.max(value, 0), max) : 0;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (normalizedValue / max) * circumference;

  const getStatusBadge = () => {
    switch (status) {
      case 'Online':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Online
          </span>
        );
      case 'Offline':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
            Offline
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
            Waiting for Data
          </span>
        );
    }
  };

  return (
    <div className="glass-card rounded-[24px] p-6 flex flex-col items-center justify-between text-center relative overflow-hidden group hover:shadow-lg transition-all duration-300">
      {/* Background Decor */}
      <div className="absolute -top-12 -right-12 w-24 h-24 bg-slate-100 dark:bg-slate-800/20 rounded-full blur-xl group-hover:scale-125 transition-transform" />

      <div className="w-full flex items-center justify-between mb-4 relative z-10">
        <span className="text-xs font-outfit font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{title}</span>
        {getStatusBadge()}
      </div>

      {/* SVG Circular Gauge */}
      <div className="relative flex items-center justify-center my-2">
        <svg className="w-36 h-36 transform -rotate-90">
          {/* Background circle */}
          <circle
            className="text-slate-100 dark:text-slate-800"
            strokeWidth={stroke}
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx="72"
            cy="72"
          />
          {/* Indicator track */}
          <circle
            className="animate-gauge"
            strokeWidth={stroke}
            strokeDasharray={circumference}
            strokeDashoffset={status === 'Offline' ? circumference : strokeDashoffset}
            strokeLinecap="round"
            stroke={color}
            fill="transparent"
            r={radius}
            cx="72"
            cy="72"
          />
        </svg>

        {/* Center overlay text */}
        <div className="absolute flex flex-col items-center justify-center">
          <div className="p-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 mb-1 border border-slate-200/40 dark:border-slate-700/60 shadow-sm text-slate-650 dark:text-slate-300">
            <Icon className="w-4 h-4" />
          </div>
          <span className="text-xl font-outfit font-extrabold text-slate-800 dark:text-white leading-none">
            {status === 'Offline' ? '--' : value}
          </span>
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 mt-1 uppercase tracking-wider">
            {unit}
          </span>
        </div>
      </div>

      {/* Calibration details */}
      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/60 w-full flex items-center justify-between text-[10px] text-slate-400 dark:text-slate-500 font-semibold">
        <span>Range: 0 - {max}</span>
        <span>Accuracy: ±0.5%</span>
      </div>
    </div>
  );
}

export default function GaugesSection() {
  const { liveVoltage, liveCurrent, livePower, energyConsumption, espDevices } = useApp();
  const mainDevice = espDevices[0] || { status: 'Offline' };

  return (
    <div className="space-y-4">
      {/* Title */}
      <div className="flex items-center gap-2">
        <Activity className="w-5 h-5 text-brand-blue-500" />
        <h2 className="text-lg font-outfit font-bold text-slate-800 dark:text-white">Real-Time Monitor Calibration</h2>
      </div>

      {/* Grid of Gauges */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <CircularGauge
          title="Line Voltage Meter"
          value={liveVoltage}
          max={300}
          unit="VAC (Volt)"
          color="#06b6d4" // Cyan
          icon={Activity}
          status={mainDevice.status === 'Connected' ? 'Online' : 'Offline'}
        />
        <CircularGauge
          title="Current Meter"
          value={liveCurrent}
          max={20}
          unit="Amps (I)"
          color="#3b82f6" // Blue
          icon={Gauge}
          status={mainDevice.status === 'Connected' ? 'Online' : 'Offline'}
        />
        <CircularGauge
          title="Active Power Meter"
          value={livePower}
          max={5000}
          unit="Watts (W)"
          color="#f59e0b" // Amber
          icon={Zap}
          status={mainDevice.status === 'Connected' ? 'Online' : 'Offline'}
        />
        <CircularGauge
          title="Total Energy Meter"
          value={energyConsumption !== null ? Number(energyConsumption.toFixed(2)) : 0}
          max={100}
          unit="kWh (Energy)"
          color="#10b981" // Emerald
          icon={Flame}
          status={mainDevice.status === 'Connected' ? 'Online' : 'Offline'}
        />
      </div>
    </div>
  );
}
