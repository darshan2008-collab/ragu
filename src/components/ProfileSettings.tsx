import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { User, Shield, Bell, Check, Edit2, Key, Globe, Eye, Settings } from 'lucide-react';

export default function ProfileSettings() {
  const { activeTab, profile, updateProfile, settings, updateSettings } = useApp();

  // Profile Edit states
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);

  // Password Modal
  const [isPasswordModal, setIsPasswordModal] = useState(false);

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, email, phone });
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      {/* 1. PROFILE TAB VIEW */}
      {activeTab === 'profile' && (
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-brand-blue-500" />
            <h2 className="text-lg font-outfit font-bold text-slate-800 dark:text-white">Admin Profile Workspace</h2>
          </div>

          <div className="glass-card rounded-[28px] p-6 md:p-8 border border-slate-200 dark:border-slate-800">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
              {/* Profile image with edit hover */}
              <div className="relative group cursor-pointer">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-28 h-28 rounded-full ring-4 ring-brand-blue-500/20 group-hover:ring-brand-blue-500 transition-all object-cover shadow-md"
                />
              </div>

              {/* Detail fields / Editor */}
              <div className="flex-1 w-full space-y-6">
                {!isEditing ? (
                  <div className="space-y-4">
                    <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                      <h3 className="text-2xl font-outfit font-extrabold text-slate-800 dark:text-white">
                        {profile.name}
                      </h3>
                      <p className="text-xs text-brand-blue-600 dark:text-brand-cyan-400 font-bold uppercase tracking-wider mt-1">
                        {profile.role}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold">
                      <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200/40 dark:border-slate-800/60">
                        <p className="text-[9px] text-slate-400 dark:text-slate-500 uppercase tracking-widest">Email Address</p>
                        <p className="text-slate-750 dark:text-slate-200 font-mono mt-1">{profile.email}</p>
                      </div>
                      <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200/40 dark:border-slate-800/60">
                        <p className="text-[9px] text-slate-400 dark:text-slate-500 uppercase tracking-widest">Phone Line</p>
                        <p className="text-slate-750 dark:text-slate-200 font-mono mt-1">{profile.phone}</p>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        onClick={() => setIsEditing(true)}
                        className="px-6 py-3 bg-brand-blue-500 text-white rounded-xl font-bold font-outfit text-xs hover:bg-brand-blue-600 shadow-md shadow-brand-blue-500/10 transition flex items-center gap-1.5"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        Edit Profile
                      </button>
                      <button
                        onClick={() => setIsPasswordModal(true)}
                        className="px-6 py-3 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-bold font-outfit text-xs hover:bg-slate-100 dark:hover:bg-slate-750 border border-slate-200/50 dark:border-slate-700/65 transition flex items-center gap-1.5"
                      >
                        <Key className="w-3.5 h-3.5" />
                        Change Password
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleProfileSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1.5">Full Name</label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-xs focus:ring-2 focus:ring-brand-blue-500/20 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1.5">Email Address</label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-xs focus:ring-2 focus:ring-brand-blue-500/20 focus:outline-none"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1.5">Phone Line</label>
                        <input
                          type="text"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          required
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-xs focus:ring-2 focus:ring-brand-blue-500/20 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        type="submit"
                        className="px-6 py-3 bg-brand-emerald-500 text-white rounded-xl font-bold font-outfit text-xs hover:bg-brand-emerald-600 shadow-md shadow-brand-emerald-500/10 transition flex items-center gap-1.5"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Save Changes
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setName(profile.name);
                          setEmail(profile.email);
                          setPhone(profile.phone);
                          setIsEditing(false);
                        }}
                        className="px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-650 dark:text-slate-350 rounded-xl font-bold font-outfit text-xs hover:bg-slate-200 dark:hover:bg-slate-750 transition"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. SETTINGS TAB VIEW */}
      {activeTab === 'settings' && (
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-brand-blue-500" />
            <h2 className="text-lg font-outfit font-bold text-slate-800 dark:text-white">Smart Home Dashboard Preferences</h2>
          </div>

          <div className="glass-card rounded-[28px] p-6 md:p-8 border border-slate-200 dark:border-slate-800 space-y-8">
            
            {/* Appearance Section */}
            <div className="space-y-4">
              <h3 className="text-xs font-outfit font-bold text-slate-450 dark:text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800/80 pb-2">
                Appearance & Regional
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Display Language</label>
                  <select
                    value={settings.language}
                    onChange={(e) => updateSettings({ language: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-755 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold focus:outline-none"
                  >
                    <option>English (US)</option>
                    <option>Spanish (Español)</option>
                    <option>French (Français)</option>
                    <option>German (Deutsch)</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Time Zone Configuration</label>
                  <select
                    value={settings.timezone}
                    onChange={(e) => updateSettings({ timezone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-755 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold focus:outline-none"
                  >
                    <option>GMT -5 (EST)</option>
                    <option>GMT 0 (UTC)</option>
                    <option>GMT +1 (CET)</option>
                    <option>GMT +5:30 (IST)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Energy preferences */}
            <div className="space-y-4">
              <h3 className="text-xs font-outfit font-bold text-slate-450 dark:text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800/80 pb-2">
                Grid & Alarm Thresholds
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Billing Currency</label>
                  <select
                    value={settings.currency}
                    onChange={(e) => updateSettings({ currency: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-755 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold focus:outline-none"
                  >
                    <option>USD ($)</option>
                    <option>EUR (€)</option>
                    <option>GBP (£)</option>
                    <option>INR (₹)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Energy Metrics Unit</label>
                  <select
                    value={settings.energyUnit}
                    onChange={(e) => updateSettings({ energyUnit: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-755 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold focus:outline-none"
                  >
                    <option>kWh</option>
                    <option>Wh</option>
                    <option>MegaJoules (MJ)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Overvoltage Threshold (V)</label>
                  <input
                    type="number"
                    value={settings.voltageThresholdHigh}
                    onChange={(e) => updateSettings({ voltageThresholdHigh: Number(e.target.value) })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-755 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-brand-blue-500/10 font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Undervoltage Threshold (V)</label>
                  <input
                    type="number"
                    value={settings.voltageThresholdLow}
                    onChange={(e) => updateSettings({ voltageThresholdLow: Number(e.target.value) })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-755 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-brand-blue-500/10 font-semibold"
                  />
                </div>
              </div>
            </div>

            {/* Notification triggers */}
            <div className="space-y-4">
              <h3 className="text-xs font-outfit font-bold text-slate-450 dark:text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800/80 pb-2">
                Push Alarms & System Alerts
              </h3>
              
              <div className="space-y-3.5">
                <div className="flex items-center justify-between text-xs p-3.5 bg-slate-50 dark:bg-slate-850/30 rounded-2xl border border-slate-200/40 dark:border-slate-800/50">
                  <div>
                    <p className="font-bold text-slate-800 dark:text-white">Push notifications</p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500">Send warnings directly to notification drawer.</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-brand-blue-600 focus:ring-brand-blue-500 border-slate-300 bg-white dark:bg-slate-800 dark:border-slate-700" />
                </div>

                <div className="flex items-center justify-between text-xs p-3.5 bg-slate-50 dark:bg-slate-850/30 rounded-2xl border border-slate-200/40 dark:border-slate-800/50">
                  <div>
                    <p className="font-bold text-slate-800 dark:text-white">Email alerts on grid critical alarms</p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500">Send emergency emails when voltage triggers alert thresholds.</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-brand-blue-600 focus:ring-brand-blue-500 border-slate-300 bg-white dark:bg-slate-800 dark:border-slate-700" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {isPasswordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 dark:bg-black/60 backdrop-blur-sm">
          <div className="glass-card rounded-[28px] max-w-sm w-full p-6 relative overflow-hidden border border-slate-200 dark:border-slate-800">
            <h3 className="font-outfit font-extrabold text-base text-slate-800 dark:text-white mb-4">Reset Credentials</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1.5">Current Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-xs focus:ring-2 focus:ring-brand-blue-500/20 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1.5">New Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-xs focus:ring-2 focus:ring-brand-blue-500/20 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3.5">
              <button
                onClick={() => setIsPasswordModal(false)}
                className="px-4 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-655 dark:text-slate-350 rounded-xl font-bold font-outfit text-xs hover:bg-slate-200 dark:hover:bg-slate-750 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => setIsPasswordModal(false)}
                className="px-4 py-2.5 bg-brand-blue-500 text-white rounded-xl font-bold font-outfit text-xs hover:bg-brand-blue-650 shadow-md shadow-brand-blue-500/10 transition"
              >
                Change Password
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
