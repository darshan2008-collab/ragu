import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Cpu, Zap, Lock, User, Eye, EyeOff, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Login() {
  const { loginUser, signUpUser } = useApp();
  
  // Tab states: 'login' or 'signup'
  const [formMode, setFormMode] = useState<'login' | 'signup'>('login');
  
  // Field values
  const [name, setName] = useState('');
  const [username, setUsername] = useState('sarah_jenkins'); // pre-fill for mock
  const [password, setPassword] = useState('password123'); // pre-fill for mock
  const [confirmPass, setConfirmPass] = useState('');

  // UI state
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (formMode === 'login') {
      const success = loginUser(username, password);
      if (!success) {
        setErrorMsg('Invalid username or password. Try using the pre-filled credentials.');
      }
    } else {
      if (!name) {
        setErrorMsg('Please enter your full name.');
        return;
      }
      if (username.length < 3) {
        setErrorMsg('Username should be at least 3 characters.');
        return;
      }
      if (password.length < 6) {
        setErrorMsg('Password should be at least 6 characters.');
        return;
      }
      if (password !== confirmPass) {
        setErrorMsg('Passwords do not match.');
        return;
      }
      
      signUpUser(name, username, password);
    }
  };

  const switchMode = (mode: 'login' | 'signup') => {
    setFormMode(mode);
    setErrorMsg('');
    if (mode === 'signup') {
      setName('');
      setUsername('');
      setPassword('');
      setConfirmPass('');
    } else {
      setUsername('sarah_jenkins');
      setPassword('password123');
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-grid-pattern px-4 sm:px-6 lg:px-8 py-12 overflow-hidden bg-[#fafbfc] dark:bg-[#0b0f19] text-slate-800 dark:text-slate-200 transition-colors duration-300">
      {/* Dynamic Background Blurs */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-brand-blue-500/10 rounded-full blur-[110px] animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-cyan-500/10 rounded-full blur-[130px] animate-float pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo and Tagline */}
        <div className="text-center mb-8 flex flex-col items-center">
          <div className="bg-gradient-to-tr from-brand-blue-600 to-brand-cyan-500 p-3 rounded-2xl text-white shadow-xl shadow-brand-blue-500/20 mb-3 animate-pulse-slow">
            <Cpu className="w-6 h-6" />
          </div>
          <h2 className="font-outfit font-extrabold text-3xl tracking-tight bg-gradient-to-r from-brand-blue-600 via-brand-cyan-500 to-brand-emerald-500 bg-clip-text text-transparent">
            Volt Energy Grid
          </h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider mt-1">
            Enterprise Smart Metering Client
          </p>
        </div>

        {/* Auth Glass Card */}
        <div className="glass-card rounded-[32px] p-8 border border-slate-200/80 dark:border-slate-800/80 shadow-2xl relative">
          
          {/* Card Headers tabs */}
          <div className="flex bg-slate-100 dark:bg-slate-800/85 p-1 rounded-2xl mb-8 text-xs font-bold font-outfit border border-slate-200/20 dark:border-slate-700/35">
            <button
              onClick={() => switchMode('login')}
              className={`flex-1 py-3 rounded-xl transition ${
                formMode === 'login'
                  ? 'bg-white dark:bg-slate-700 text-brand-blue-600 dark:text-brand-cyan-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => switchMode('signup')}
              className={`flex-1 py-3 rounded-xl transition ${
                formMode === 'signup'
                  ? 'bg-white dark:bg-slate-700 text-brand-blue-600 dark:text-brand-cyan-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* 1. Name field (Sign Up only) */}
            {formMode === 'signup' && (
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400 dark:text-slate-500 pointer-events-none" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Sarah Jenkins"
                    required
                    className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-850 text-slate-800 dark:text-white text-xs font-medium focus:ring-2 focus:ring-brand-blue-500/10 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* 2. Username field */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Username</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400 dark:text-slate-500 pointer-events-none" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. sarah_jenkins"
                  required
                  className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-850 text-slate-800 dark:text-white text-xs font-medium focus:ring-2 focus:ring-brand-blue-500/10 focus:outline-none"
                />
              </div>
            </div>

            {/* 3. Password field */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Password</label>
                {formMode === 'login' && (
                  <a href="#reset" className="text-[10px] font-bold text-brand-blue-600 dark:text-brand-cyan-400 hover:underline">Forgot?</a>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400 dark:text-slate-500 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-11 pr-11 py-3 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-850 text-slate-800 dark:text-white text-xs font-medium focus:ring-2 focus:ring-brand-blue-500/10 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-slate-400 dark:text-slate-500 hover:text-slate-655"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* 4. Confirm Password field (Sign Up only) */}
            {formMode === 'signup' && (
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400 dark:text-slate-500 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPass}
                    onChange={(e) => setConfirmPass(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-850 text-slate-800 dark:text-white text-xs font-medium focus:ring-2 focus:ring-brand-blue-500/10 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Error messaging */}
            {errorMsg && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-3.5 bg-rose-500/10 text-rose-600 dark:text-rose-450 border border-rose-500/20 text-xs font-semibold rounded-xl"
              >
                {errorMsg}
              </motion.div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-brand-blue-600 to-brand-blue-500 hover:from-brand-blue-700 hover:to-brand-blue-600 text-white rounded-2xl font-bold font-outfit text-sm shadow-md shadow-brand-blue-500/15 transition-all flex items-center justify-center gap-1.5"
            >
              {formMode === 'login' ? 'Sign In to Dashboard' : 'Create Smart Profile'}
              <ArrowRight className="w-4 h-4" />
            </button>

          </form>

          {/* Hint Helper for Mock Testing */}
          {formMode === 'login' && (
            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-400 dark:text-slate-500 font-semibold">
              <p className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald-500" />
                Demo Credentials preloaded above. Just click Sign In!
              </p>
            </div>
          )}

        </div>

        {/* Footer info */}
        <div className="mt-8 flex justify-between items-center text-[10px] text-slate-400 dark:text-slate-500 font-semibold px-4">
          <span>Client Terminal v1.0.0</span>
          <span>SSL Encryption active</span>
        </div>
      </motion.div>
    </div>
  );
}
