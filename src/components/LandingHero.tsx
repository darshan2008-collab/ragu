import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRight, Cpu, Zap, Wifi, Lightbulb, Activity, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LandingHero() {
  const { setActiveTab, connectAllDevices, isTelemetryActive } = useApp();

  const handleConnect = () => {
    connectAllDevices();
    setActiveTab('dashboard');
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden bg-grid-pattern py-8 md:py-20">
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 bg-brand-blue-500/10 rounded-full blur-[100px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-brand-cyan-500/10 rounded-full blur-[120px] animate-float" />
      <div className="absolute top-1/3 right-1/4 w-60 h-60 bg-emerald-500/5 rounded-full blur-[90px] animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-6 text-center lg:text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-blue-500/10 text-brand-blue-600 dark:text-brand-cyan-400 text-xs font-bold font-outfit uppercase tracking-widest border border-brand-blue-500/15"
            >
              <Zap className="w-3.5 h-3.5 text-brand-cyan-500 animate-bounce" />
              ESP32 Real-Time Integration
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-outfit font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]"
            >
              Smart Electric <br />
              <span className="bg-gradient-to-r from-brand-blue-600 via-brand-cyan-500 to-brand-emerald-500 bg-clip-text text-transparent">
                Home Management
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm sm:text-lg text-slate-650 dark:text-slate-350 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light"
            >
              Monitor, Analyze, and Optimize your electricity usage in real time. Access precision metrics streamed straight from your local ESP32 IoT nodes.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={() => setActiveTab('dashboard')}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-brand-blue-600 to-brand-blue-500 hover:from-brand-blue-700 hover:to-brand-blue-600 text-white rounded-2xl font-semibold font-outfit text-sm shadow-lg shadow-brand-blue-500/25 hover:shadow-brand-blue-600/35 hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 group"
              >
                View Live Dashboard
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={handleConnect}
                className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-slate-800 text-slate-700 dark:text-white border border-slate-200 dark:border-slate-700 rounded-2xl font-semibold font-outfit text-sm hover:bg-slate-55 dark:hover:bg-slate-750 hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Cpu className="w-4 h-4 text-brand-cyan-500" />
                {isTelemetryActive ? 'ESP32 Connected' : 'Connect ESP32 Device'}
              </button>
            </motion.div>

            {/* Micro Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-200/60 dark:border-slate-800 max-w-md mx-auto lg:mx-0"
            >
              <div className="flex flex-col items-center lg:items-start">
                <span className="font-outfit font-extrabold text-slate-800 dark:text-white text-base sm:text-lg">220V+</span>
                <span className="text-[9px] sm:text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider">Precision Line V</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="font-outfit font-extrabold text-slate-800 dark:text-white text-base sm:text-lg">&lt; 100ms</span>
                <span className="text-[9px] sm:text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider">Stream Latency</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="font-outfit font-extrabold text-slate-800 dark:text-white text-base sm:text-lg">AES-128</span>
                <span className="text-[9px] sm:text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider">Secure Websocket</span>
              </div>
            </motion.div>
          </div>

          {/* Interactive Hero Illustration */}
          <div className="lg:col-span-6 flex justify-center items-center relative w-full px-2 sm:px-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full max-w-[340px] xs:max-w-[400px] sm:max-w-[460px] aspect-square rounded-[28px] sm:rounded-[36px] bg-slate-900 border border-slate-800 relative overflow-hidden shadow-2xl p-4 sm:p-6 flex flex-col justify-between"
            >
              {/* Grid Background inside card */}
              <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px] sm:[background-size:24px_24px] opacity-35" />
              
              {/* Header inside simulated screen */}
              <div className="relative z-10 flex items-center justify-between border-b border-slate-850 pb-3">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <div className={`w-2.5 h-2.5 rounded-full ${isTelemetryActive ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500 animate-ping'}`} />
                  <span className="text-slate-400 font-outfit text-[10px] sm:text-xs font-semibold">
                    {isTelemetryActive ? 'ESP32-TELEMETRY-ACTIVE' : 'ESP32-STREAM-OFFLINE'}
                  </span>
                </div>
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-slate-800" />
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-slate-800" />
                </div>
              </div>

              {/* Schematic Node Grid */}
              <div className="relative z-10 flex-1 my-4 sm:my-6 grid grid-cols-3 grid-rows-3 gap-1.5 sm:gap-2 items-center justify-center">
                {/* Simulated circuits and connections */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-brand-cyan-500/20 stroke-2" fill="none">
                  <path d="M 40,40 L 120,40 L 120,120 L 200,120" />
                  <path d="M 120,40 L 280,160" />
                  <path d="M 40,200 L 200,200" />
                </svg>

                {/* Simulated Nodes */}
                <div className="flex flex-col items-center justify-center p-1.5 sm:p-3 rounded-xl sm:rounded-2xl bg-slate-850/50 border border-slate-800/80">
                  <Wifi className="w-4 h-4 sm:w-6 sm:h-6 text-brand-cyan-500 mb-0.5 sm:mb-1 animate-pulse" />
                  <span className="text-[8px] sm:text-[10px] text-slate-400 font-bold">{isTelemetryActive ? 'WIFI-OK' : 'DISCONNECT'}</span>
                </div>
                
                <div className="col-span-2 p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-gradient-to-r from-brand-blue-600/10 to-brand-cyan-500/10 border border-brand-blue-500/20 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-brand-blue-500 animate-pulse" />
                    <div className="text-left">
                      <p className="text-[7px] sm:text-[9px] text-slate-450 font-semibold uppercase leading-none">Frequency</p>
                      <p className="text-[10px] sm:text-xs font-outfit font-extrabold text-white mt-0.5">{isTelemetryActive ? '50.02 Hz' : '--'}</p>
                    </div>
                  </div>
                  <span className={`text-[7px] sm:text-[9px] px-1.5 py-0.5 rounded-full font-bold border ${isTelemetryActive ? 'bg-emerald-500/10 text-emerald-450 border-emerald-500/20' : 'bg-slate-800 text-slate-500 border-slate-700/50'}`}>
                    {isTelemetryActive ? 'STABLE' : 'OFFLINE'}
                  </span>
                </div>

                <div className="col-span-2 p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-slate-850/50 border border-slate-800/80 flex items-center gap-2 sm:gap-3">
                  <Cpu className="w-5 h-5 sm:w-7 sm:h-7 text-brand-blue-500" />
                  <div className="text-left">
                    <p className="text-[7px] sm:text-[8px] text-slate-450 font-bold leading-none">CHIP TELEMETRY</p>
                    <p className="text-[10px] sm:text-xs font-outfit font-extrabold text-white mt-0.5">ESP32-WROOM-32E</p>
                  </div>
                </div>
                
                <div className="flex flex-col items-center justify-center p-1.5 sm:p-3 rounded-xl sm:rounded-2xl bg-slate-850/50 border border-slate-800/80">
                  <Lightbulb className="w-4 h-4 sm:w-6 sm:h-6 text-brand-emerald-500 mb-0.5 sm:mb-1 animate-pulse" />
                  <span className="text-[8px] sm:text-[10px] text-slate-400 font-bold">{isTelemetryActive ? '3 LOAD ON' : '0 LOAD ON'}</span>
                </div>

                <div className="p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-slate-850/50 border border-slate-800/80 flex flex-col items-center justify-center">
                  <p className="text-[7px] sm:text-[8px] text-slate-450 font-bold uppercase leading-none">Line V</p>
                  <p className="text-[11px] sm:text-sm font-outfit font-extrabold text-brand-cyan-500 mt-0.5">{isTelemetryActive ? '228.4 V' : '--'}</p>
                </div>
                <div className="p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-slate-850/50 border border-slate-800/80 flex flex-col items-center justify-center">
                  <p className="text-[7px] sm:text-[8px] text-slate-450 font-bold uppercase leading-none">Current</p>
                  <p className="text-[11px] sm:text-sm font-outfit font-extrabold text-amber-500 mt-0.5">{isTelemetryActive ? '1.82 A' : '--'}</p>
                </div>
                <div className="p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-brand-emerald-500/10 border border-brand-emerald-500/20 flex flex-col items-center justify-center">
                  <p className="text-[7px] sm:text-[8px] text-brand-emerald-450 font-bold uppercase leading-none">Live Power</p>
                  <p className="text-[11px] sm:text-sm font-outfit font-extrabold text-brand-emerald-500 mt-0.5">{isTelemetryActive ? '415 W' : '--'}</p>
                </div>
              </div>

              {/* Status Footer */}
              <div className="relative z-10 border-t border-slate-850 pt-3 flex items-center justify-between text-[8px] sm:text-[10px] text-slate-500 font-semibold">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-brand-emerald-500" />
                  {isTelemetryActive ? 'SSL Handshake active' : 'Handshake idle'}
                </span>
                <span>{isTelemetryActive ? 'Uptime: 2s' : 'Uptime: 0s'}</span>
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
