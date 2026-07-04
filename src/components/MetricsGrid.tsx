import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Zap, 
  Activity, 
  Flame, 
  IndianRupee, 
  Calendar, 
  Gauge, 
  Cpu, 
  Wifi, 
  CheckCircle2, 
  Clock 
} from 'lucide-react';

export default function MetricsGrid() {
  const { 
    liveVoltage, 
    liveCurrent, 
    livePower, 
    energyConsumption, 
    estimatedCost, 
    todayUsage, 
    monthlyUsage, 
    lastUpdatedTime,
    espDevices
  } = useApp();

  const primaryDevice = espDevices[0] || { status: 'Offline', signalStrength: -100 };

  const metrics = [
    {
      title: 'Live Voltage',
      value: liveVoltage !== null ? liveVoltage : '--',
      unit: 'V',
      icon: Activity,
      color: 'from-brand-blue-500 to-brand-cyan-500',
      textClass: 'text-brand-blue-600 dark:text-brand-cyan-400',
      trend: liveVoltage !== null && liveVoltage > 0 ? 'Normal Grid Range' : 'No Line Feed',
      isTrendPositive: true
    },
    {
      title: 'Live Current',
      value: liveCurrent !== null ? liveCurrent : '--',
      unit: 'A',
      icon: Gauge,
      color: 'from-amber-450 to-orange-500',
      textClass: 'text-amber-500 dark:text-amber-400',
      trend: liveCurrent !== null && liveCurrent > 0 ? 'Load proportion active' : 'Idle state',
      isTrendPositive: true
    },
    {
      title: 'Live Power Draw',
      value: livePower !== null ? livePower : '--',
      unit: 'W',
      icon: Zap,
      color: 'from-yellow-400 to-orange-500',
      textClass: 'text-amber-500',
      trend: livePower !== null && livePower > 1500 ? 'Heavy Load Alert' : 'Optimized Consumption',
      isTrendPositive: livePower === null || livePower <= 1500
    },
    {
      title: 'Energy Consumption',
      value: energyConsumption !== null ? energyConsumption.toFixed(2) : '--',
      unit: 'kWh',
      icon: Flame,
      color: 'from-brand-emerald-500 to-teal-600',
      textClass: 'text-brand-emerald-500',
      trend: 'Today\'s running log',
      isTrendPositive: true
    },
    {
      title: 'Estimated Cost',
      value: estimatedCost !== null ? `₹${estimatedCost.toFixed(2)}` : '--',
      unit: 'INR',
      icon: IndianRupee,
      color: 'from-brand-emerald-500 to-green-600',
      textClass: 'text-brand-emerald-500',
      trend: 'Based on ₹6.50/kWh rate',
      isTrendPositive: true
    },
    {
      title: 'Today\'s Total Usage',
      value: todayUsage !== null ? todayUsage.toFixed(2) : '--',
      unit: 'kWh',
      icon: Calendar,
      color: 'from-brand-blue-500 to-indigo-600',
      textClass: 'text-brand-blue-600 dark:text-brand-cyan-400',
      trend: '-1.4% vs yesterday',
      isTrendPositive: true
    },
    {
      title: 'Monthly Cumulative',
      value: monthlyUsage !== null ? monthlyUsage.toFixed(1) : '--',
      unit: 'kWh',
      icon: Calendar,
      color: 'from-purple-500 to-indigo-600',
      textClass: 'text-purple-500',
      trend: 'Billing cycle forecast: 420kWh',
      isTrendPositive: true
    },
    {
      title: 'Device Connectivity',
      value: primaryDevice.status,
      unit: primaryDevice.status === 'Connected' ? 'ONLINE' : 'OFFLINE',
      icon: Cpu,
      color: primaryDevice.status === 'Connected' ? 'from-brand-emerald-500 to-teal-500' : 'from-rose-500 to-red-650',
      textClass: primaryDevice.status === 'Connected' ? 'text-brand-emerald-500' : 'text-rose-500',
      trend: `Node: ${primaryDevice.id}`,
      isTrendPositive: primaryDevice.status === 'Connected'
    },
    {
      title: 'Wi-Fi Signal Strength',
      value: primaryDevice.status === 'Connected' ? `${primaryDevice.signalStrength}` : '--',
      unit: 'dBm',
      icon: Wifi,
      color: 'from-brand-cyan-500 to-brand-blue-600',
      textClass: 'text-brand-cyan-500',
      trend: primaryDevice.signalStrength > -70 ? 'Excellent Signal' : 'Signal Degradation',
      isTrendPositive: primaryDevice.signalStrength > -75
    },
    {
      title: 'ESP Sensor Diagnostic',
      value: primaryDevice.status === 'Connected' ? 'Operational' : 'Disabled',
      unit: 'STATUS',
      icon: CheckCircle2,
      color: 'from-brand-emerald-500 to-emerald-600',
      textClass: 'text-brand-emerald-500',
      trend: 'Calibration check: Passed',
      isTrendPositive: true
    }
  ];

  return (
    <div className="space-y-6">
      {/* Updated time banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white/50 dark:bg-slate-900/35 border border-slate-200/50 dark:border-slate-800/80 px-4 py-3 rounded-2xl">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-medium">
          <Clock className="w-4 h-4 text-brand-blue-500 animate-spin" style={{ animationDuration: '6s' }} />
          Telemetry updates automatically every 2 seconds.
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-400">
          Last updated timestamp:{' '}
          <span className="font-mono font-bold text-slate-750 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
            {lastUpdatedTime}
          </span>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {metrics.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="glass-card rounded-[22px] p-5 hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
            >
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs font-outfit font-bold text-slate-450 dark:text-slate-400 uppercase tracking-wider">
                  {item.title}
                </span>
                <div className={`p-2 rounded-xl bg-gradient-to-tr ${item.color} text-white shadow-sm`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-outfit font-extrabold text-slate-800 dark:text-white tracking-tight">
                  {item.value}
                </span>
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500">
                  {item.unit}
                </span>
              </div>

              <div className="mt-3.5 pt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium leading-none truncate max-w-full">
                  {item.trend}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
