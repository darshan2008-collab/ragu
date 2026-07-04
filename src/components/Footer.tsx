import React from 'react';
import { Cpu } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-205 dark:border-slate-800/80 py-8 transition-colors duration-300 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo and metadata */}
          <div className="flex items-center gap-2">
            <div className="bg-brand-blue-500/10 p-1.5 rounded-lg text-brand-blue-500">
              <Cpu className="w-4 h-4" />
            </div>
            <div className="text-left">
              <p className="font-outfit font-extrabold text-slate-800 dark:text-white text-xs">VOLT SMART SYSTEM</p>
              <p className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">ESP32 IoT Nodes Firmware v2.4.1</p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <a href="#about" className="hover:text-brand-blue-500 dark:hover:text-brand-cyan-400 transition">About System</a>
            <a href="#docs" className="hover:text-brand-blue-500 dark:hover:text-brand-cyan-400 transition">API Documentation</a>
            <a href="#contact" className="hover:text-brand-blue-500 dark:hover:text-brand-cyan-400 transition">Node Support</a>
            <a href="#privacy" className="hover:text-brand-blue-500 dark:hover:text-brand-cyan-400 transition">Privacy Policy</a>
            <a href="#terms" className="hover:text-brand-blue-500 dark:hover:text-brand-cyan-400 transition">Terms of Service</a>
          </div>

          {/* Build Info */}
          <div className="text-center md:text-right text-[10px] text-slate-400 dark:text-slate-500">
            <p>© {new Date().getFullYear()} Volt System. All rights reserved.</p>
            <p className="mt-0.5 font-mono text-[9px]">Web-App Client v1.0.0-beta</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
