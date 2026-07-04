import React from 'react';
import { useApp } from '../context/AppContext';
import { FileText, Printer, FileSpreadsheet, Download, Calendar, Activity, Zap } from 'lucide-react';

export default function ReportsPanel() {
  const { addNotification, todayUsage, estimatedCost } = useApp();

  const mockReports = [
    {
      id: 'rep-daily',
      title: 'Daily Energy Report',
      period: 'Today (Real-time)',
      icon: Calendar,
      summary: 'Precision logging detailing voltage spikes, peak active currents, active hours by room, and hourly distribution loads.',
      metrics: {
        consumption: todayUsage !== null ? `${todayUsage.toFixed(2)} kWh` : '-- kWh',
        cost: estimatedCost !== null ? `₹${estimatedCost.toFixed(2)}` : '--',
        efficiency: todayUsage !== null && todayUsage > 25 ? 'High Demand' : 'Efficient'
      },
      color: 'border-brand-blue-500/25 bg-brand-blue-500/5'
    },
    {
      id: 'rep-weekly',
      title: 'Weekly Grid Report',
      period: 'Last 7 Days',
      icon: Activity,
      summary: 'Aggregated analytics of weekly appliance active cycles, baseline loads, and grid signal diagnostics.',
      metrics: { consumption: '98.4 kWh', cost: '₹639.60', efficiency: 'Stable' },
      color: 'border-brand-cyan-500/25 bg-brand-cyan-500/5'
    },
    {
      id: 'rep-monthly',
      title: 'Monthly Utility Audit',
      period: 'Current Billing Cycle',
      icon: Zap,
      summary: 'Complete audit analysis for utility companies. Includes daily loads, carbon footprint, and power factors.',
      metrics: { consumption: '384.2 kWh', cost: '₹2,497.30', efficiency: 'Optimized' },
      color: 'border-brand-emerald-500/25 bg-brand-emerald-500/5'
    },
    {
      id: 'rep-yearly',
      title: 'Annual System Audit',
      period: 'Year 2026',
      icon: FileText,
      summary: 'Long-term usage forecasts, solar-bind capability estimates, and comprehensive device lifecycle reports.',
      metrics: { consumption: '4.6 MWh', cost: '₹29,900.00', efficiency: '94.2% Rating' },
      color: 'border-purple-500/20 bg-purple-500/5'
    }
  ];

  const handleAction = (reportTitle: string, actionType: 'PDF' | 'Excel' | 'Print') => {
    let actionDesc = '';
    let statusType: 'success' | 'info' = 'success';

    if (actionType === 'PDF') {
      actionDesc = 'compiling PDF document. Download starting shortly.';
    } else if (actionType === 'Excel') {
      actionDesc = 'parsing CSV registers. Sheet download compiled.';
    } else {
      actionDesc = 'sending data buffer to default system printer.';
      statusType = 'info';
    }

    addNotification(statusType, `${reportTitle}`, `${actionType} operation: ${actionDesc}`);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex items-center gap-2">
        <FileText className="w-5 h-5 text-brand-blue-500" />
        <h2 className="text-lg font-outfit font-bold text-slate-800 dark:text-white">Telemetry Logs & Reports</h2>
      </div>

      {/* Grid of Report Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockReports.map((report) => {
          const Icon = report.icon;
          return (
            <div
              key={report.id}
              className={`glass-card rounded-[24px] p-6 border transition-all duration-300 flex flex-col justify-between hover:shadow-lg`}
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/60 shadow-sm text-brand-blue-500 dark:text-brand-cyan-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-outfit font-bold text-base text-slate-800 dark:text-white">
                        {report.title}
                      </h3>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">
                        {report.period}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Body Summary */}
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-5">
                  {report.summary}
                </p>

                {/* Key Metrics */}
                <div className="grid grid-cols-3 gap-3 bg-slate-50/50 dark:bg-slate-850/20 p-3.5 rounded-xl border border-slate-100/60 dark:border-slate-800/40 text-xs mb-6">
                  <div>
                    <p className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wide">Usage</p>
                    <p className="font-mono font-extrabold text-slate-750 dark:text-slate-205 mt-0.5">{report.metrics.consumption}</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wide">Charge</p>
                    <p className="font-mono font-extrabold text-slate-750 dark:text-slate-205 mt-0.5">{report.metrics.cost}</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wide">Health</p>
                    <p className="font-outfit font-extrabold text-brand-emerald-500 mt-0.5">{report.metrics.efficiency}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons row */}
              <div className="grid grid-cols-3 gap-2.5 pt-4 border-t border-slate-100 dark:border-slate-800/60">
                <button
                  onClick={() => handleAction(report.title, 'PDF')}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-brand-blue-500 hover:text-white dark:hover:bg-brand-blue-600 rounded-xl text-[10px] font-extrabold uppercase tracking-wide border border-slate-200/50 dark:border-slate-700/60 transition duration-200"
                >
                  <Download className="w-3.5 h-3.5" />
                  PDF
                </button>
                <button
                  onClick={() => handleAction(report.title, 'Excel')}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-brand-emerald-500 hover:text-white dark:hover:bg-brand-emerald-600 rounded-xl text-[10px] font-extrabold uppercase tracking-wide border border-slate-200/50 dark:border-slate-700/60 transition duration-200"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  Excel
                </button>
                <button
                  onClick={() => handleAction(report.title, 'Print')}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-amber-500 hover:text-white dark:hover:bg-amber-600 rounded-xl text-[10px] font-extrabold uppercase tracking-wide border border-slate-200/50 dark:border-slate-700/60 transition duration-200"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
