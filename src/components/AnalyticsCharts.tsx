import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { BarChart2, Activity, PieChart as PieIcon, TrendingUp } from 'lucide-react';

export default function AnalyticsCharts() {
  const { chartData, appliances, isTelemetryActive } = useApp();
  const [chartTab, setChartTab] = useState<'live' | 'historical' | 'distribution'>('live');
  const [timeRange, setTimeRange] = useState<'hourly' | 'daily' | 'weekly' | 'monthly'>('hourly');

  // Colors for charts
  const COLORS = ['#3b82f6', '#06b6d4', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#302b63', '#1e293b'];

  // Mock historical data based on selected time range
  const getHistoricalData = () => {
    switch (timeRange) {
      case 'daily':
        return [
          { name: 'Mon', usage: 12.4, cost: 1.86 },
          { name: 'Tue', usage: 14.2, cost: 2.13 },
          { name: 'Wed', usage: 11.8, cost: 1.77 },
          { name: 'Thu', usage: 15.6, cost: 2.34 },
          { name: 'Fri', usage: 13.1, cost: 1.96 },
          { name: 'Sat', usage: 18.2, cost: 2.73 },
          { name: 'Sun', usage: 16.9, cost: 2.53 }
        ];
      case 'weekly':
        return [
          { name: 'Wk 24', usage: 98.4, cost: 14.76 },
          { name: 'Wk 25', usage: 104.2, cost: 15.63 },
          { name: 'Wk 26', usage: 89.8, cost: 13.47 },
          { name: 'Wk 27', usage: 112.5, cost: 16.87 }
        ];
      case 'monthly':
        return [
          { name: 'Jan', usage: 384.2, cost: 57.63 },
          { name: 'Feb', usage: 412.5, cost: 61.87 },
          { name: 'Mar', usage: 395.1, cost: 59.26 },
          { name: 'Apr', usage: 365.8, cost: 54.87 },
          { name: 'May', usage: 350.2, cost: 52.53 },
          { name: 'Jun', usage: 384.2, cost: 57.63 }
        ];
      default: // hourly
        return [
          { name: '08:00', usage: 1.1, cost: 0.16 },
          { name: '10:00', usage: 1.8, cost: 0.27 },
          { name: '12:00', usage: 2.4, cost: 0.36 },
          { name: '14:00', usage: 1.5, cost: 0.22 },
          { name: '16:00', usage: 0.9, cost: 0.13 },
          { name: '18:00', usage: 3.2, cost: 0.48 },
          { name: '20:00', usage: 4.1, cost: 0.61 },
          { name: '22:00', usage: 2.8, cost: 0.42 }
        ];
    }
  };

  // Compile appliance share distribution
  const pieData = appliances
    .filter(app => app.isOnline && app.isOn)
    .map(app => ({
      name: app.name,
      value: app.power
    }));

  return (
    <div className="space-y-6">
      {/* Tab Navigation header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-brand-blue-500" />
          <h2 className="text-lg font-outfit font-bold text-slate-800 dark:text-white">Energy Intelligence Analytics</h2>
        </div>
        
        {/* Navigation buttons */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-xl self-start sm:self-auto text-xs">
          <button
            onClick={() => setChartTab('live')}
            className={`flex items-center gap-1 px-4 py-2 rounded-lg font-bold font-outfit transition ${
              chartTab === 'live'
                ? 'bg-white dark:bg-slate-700 text-brand-blue-600 dark:text-brand-cyan-400 shadow-sm'
                : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            Live Waveforms
          </button>
          
          <button
            onClick={() => setChartTab('historical')}
            className={`flex items-center gap-1 px-4 py-2 rounded-lg font-bold font-outfit transition ${
              chartTab === 'historical'
                ? 'bg-white dark:bg-slate-700 text-brand-blue-600 dark:text-brand-cyan-400 shadow-sm'
                : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            <BarChart2 className="w-3.5 h-3.5" />
            Consumption Trends
          </button>
          
          <button
            onClick={() => setChartTab('distribution')}
            className={`flex items-center gap-1 px-4 py-2 rounded-lg font-bold font-outfit transition ${
              chartTab === 'distribution'
                ? 'bg-white dark:bg-slate-700 text-brand-blue-600 dark:text-brand-cyan-400 shadow-sm'
                : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            <PieIcon className="w-3.5 h-3.5" />
            Load Distribution
          </button>
        </div>
      </div>

      {/* Main Charts Containers */}
      <div className="glass-card rounded-[28px] p-6 border border-slate-200 dark:border-slate-800 transition-colors">
        
        {/* Tab 1: Live Waves */}
        {chartTab === 'live' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-outfit font-bold text-sm text-slate-800 dark:text-white">Active Grid Signal</h3>
                <p className="text-xs text-slate-400 dark:text-slate-500">Real-time telemetric signals from main electrical lines.</p>
              </div>
              <span className="text-[10px] bg-brand-cyan-500/10 text-brand-cyan-600 dark:text-brand-cyan-400 font-bold px-3 py-1.5 rounded-full border border-brand-cyan-400/25">
                ● LIVE MONITOR FEED
              </span>
            </div>

            {!isTelemetryActive || chartData.length === 0 ? (
              <div className="h-[250px] sm:h-[360px] flex flex-col items-center justify-center text-center text-slate-450 dark:text-slate-500 bg-slate-50/30 dark:bg-slate-850/10 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800/80">
                <Activity className="w-10 h-10 mb-2 stroke-[1.5] animate-pulse text-brand-blue-500" />
                <p className="font-bold text-sm text-slate-700 dark:text-slate-350">Waiting for ESP32 Connection...</p>
                <p className="text-[11px] max-w-xs mt-1 leading-normal px-4">Activate simulated nodes in the Devices tab or connect your device to begin streaming grid signals.</p>
              </div>
            ) : (
              <div className="h-[250px] sm:h-[360px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800" />
                    <XAxis dataKey="time" stroke="#94a3b8" fontSize={9} />
                    <YAxis yAxisId="left" stroke="#3b82f6" fontSize={9} domain={[215, 245]} />
                    <YAxis yAxisId="right" orientation="right" stroke="#10b981" fontSize={9} />
                    <Tooltip 
                      contentStyle={{ 
                        background: 'rgba(255,255,255,0.95)', 
                        borderColor: '#cbd5e1',
                        borderRadius: '16px',
                        fontSize: '11px',
                        color: '#0f172a'
                      }} 
                    />
                    <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                    <Line yAxisId="left" type="monotone" dataKey="voltage" stroke="#3b82f6" name="Line Voltage (V)" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
                    <Line yAxisId="right" type="monotone" dataKey="power" stroke="#10b981" name="Appliance Load (W)" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
                    <Line yAxisId="left" type="monotone" dataKey="current" stroke="#f59e0b" name="Telemetry Current (A)" strokeWidth={1.5} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Historical Bars */}
        {chartTab === 'historical' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-outfit font-bold text-sm text-slate-800 dark:text-white">Active Demand Metrics</h3>
                <p className="text-xs text-slate-400 dark:text-slate-500">Historical accumulated metrics for selected intervals.</p>
              </div>
              
              {/* Range filters */}
              <div className="flex bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl text-[10px]">
                {['hourly', 'daily', 'weekly', 'monthly'].map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range as any)}
                    className={`px-3 py-1.5 rounded-lg uppercase tracking-wider font-bold transition ${
                      timeRange === range
                        ? 'bg-white dark:bg-slate-700 text-brand-blue-600 dark:text-brand-cyan-400 shadow-xs'
                        : 'text-slate-500 hover:text-slate-750 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>

            {!isTelemetryActive ? (
              <div className="h-[250px] sm:h-[360px] flex flex-col items-center justify-center text-center text-slate-450 dark:text-slate-500 bg-slate-50/30 dark:bg-slate-850/10 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800/80">
                <BarChart2 className="w-10 h-10 mb-2 stroke-[1.5] text-brand-cyan-500" />
                <p className="font-bold text-sm text-slate-700 dark:text-slate-350">No Historical Data Available</p>
                <p className="text-[11px] max-w-xs mt-1 leading-normal px-4">Link your hardware nodes to compile historical load profiles.</p>
              </div>
            ) : (
              <div className="h-[250px] sm:h-[360px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={getHistoricalData()} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800" />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={9} />
                    <YAxis stroke="#94a3b8" fontSize={9} />
                    <Tooltip
                      contentStyle={{ 
                        background: 'rgba(255,255,255,0.95)', 
                        borderColor: '#cbd5e1',
                        borderRadius: '16px',
                        fontSize: '11px',
                        color: '#0f172a'
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                    <Bar dataKey="usage" fill="#3b82f6" name="Energy Consumed (kWh)" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="cost" fill="#10b981" name="Estimated Charges (₹)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Distribution Pie */}
        {chartTab === 'distribution' && (
          <div className="space-y-4">
            <div>
              <h3 className="font-outfit font-bold text-sm text-slate-800 dark:text-white">Active Load Allocation</h3>
              <p className="text-xs text-slate-400 dark:text-slate-500">Real-time breakdown of current loads by individual active hardware appliance.</p>
            </div>

            {!isTelemetryActive || pieData.length === 0 ? (
              <div className="h-[250px] sm:h-[300px] flex flex-col items-center justify-center text-center text-slate-455 dark:text-slate-500 bg-slate-50/30 dark:bg-slate-850/10 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800/80">
                <PieIcon className="w-10 h-10 mb-2 stroke-[1.5] text-brand-emerald-500" />
                <p className="font-bold text-sm text-slate-700 dark:text-slate-350">No Active Loads Registered</p>
                <p className="text-[11px] max-w-xs mt-1 leading-normal px-4">Turn ON simulated appliances in the grid card deck to compile distribution metrics.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="h-[250px] sm:h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={65}
                        outerRadius={100}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                
                {/* Legend checklist */}
                <div className="space-y-2 max-h-[250px] overflow-y-auto pr-2 no-scrollbar">
                  {pieData.map((item, index) => (
                    <div key={item.name} className="flex items-center justify-between text-xs p-2 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200/45 dark:border-slate-800/60">
                      <div className="flex items-center gap-2">
                        <span 
                          className="w-3.5 h-3.5 rounded-md flex-shrink-0" 
                          style={{ backgroundColor: COLORS[index % COLORS.length] }} 
                        />
                        <span className="font-bold text-slate-750 dark:text-slate-350">{item.name}</span>
                      </div>
                      <span className="font-mono text-slate-550 dark:text-slate-400 font-bold">{item.value} W</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
