import React from 'react';
import { useApp } from '../context/AppContext';
import { X, CheckCheck, Trash2, BellOff, AlertTriangle, AlertCircle, Info, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function NotificationDrawer() {
  const { 
    notifications, 
    markAsRead, 
    markAllAsRead, 
    clearNotifications, 
    isNotificationOpen, 
    setIsNotificationOpen 
  } = useApp();

  const getIcon = (type: string) => {
    switch (type) {
      case 'error': return <AlertCircle className="w-5 h-5 text-rose-500" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-amber-500" />;
      case 'success': return <CheckCircle2 className="w-5 h-5 text-emerald-500" />;
      default: return <Info className="w-5 h-5 text-brand-blue-500" />;
    }
  };

  const getBadgeClass = (type: string) => {
    switch (type) {
      case 'error': return 'bg-rose-500/10 text-rose-600 dark:text-rose-400';
      case 'warning': return 'bg-amber-500/10 text-amber-600 dark:text-amber-400';
      case 'success': return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400';
      default: return 'bg-brand-blue-500/10 text-brand-blue-600 dark:text-brand-cyan-400';
    }
  };

  return (
    <AnimatePresence>
      {isNotificationOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsNotificationOpen(false)}
            className="fixed inset-0 z-50 bg-slate-900/40 dark:bg-black/60 backdrop-blur-sm"
          />

          {/* Side Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col transition-colors duration-300"
          >
            {/* Header */}
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-brand-blue-500/10 text-brand-blue-500 rounded-lg">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="font-outfit font-bold text-lg text-slate-800 dark:text-white">Alarms & Notifications</h3>
              </div>
              <button 
                onClick={() => setIsNotificationOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Toolbar */}
            {notifications.length > 0 && (
              <div className="px-4 py-2 bg-slate-50 dark:bg-slate-850/30 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                <button 
                  onClick={markAllAsRead}
                  className="flex items-center gap-1 text-brand-blue-600 dark:text-brand-cyan-400 font-medium hover:underline"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  Mark all as read
                </button>
                <button 
                  onClick={clearNotifications}
                  className="flex items-center gap-1 text-slate-500 hover:text-rose-500 dark:text-slate-400 dark:hover:text-rose-400 font-medium hover:underline"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear history
                </button>
              </div>
            )}

            {/* List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar">
              {notifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-center text-slate-400 dark:text-slate-500">
                  <BellOff className="w-12 h-12 mb-3 stroke-[1.5]" />
                  <p className="font-outfit font-medium">No alerts triggered</p>
                  <p className="text-xs max-w-xs mt-1">All monitoring parameters are currently within normal thresholds.</p>
                </div>
              ) : (
                notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`p-3.5 rounded-2xl border transition-all duration-300 ${
                      notif.read
                        ? 'bg-slate-50/50 dark:bg-slate-800/20 border-slate-100 dark:border-slate-800/40 opacity-70'
                        : 'bg-white dark:bg-slate-800/50 border-slate-200/80 dark:border-slate-800 shadow-sm shadow-slate-100/50 dark:shadow-none'
                    }`}
                  >
                    <div className="flex gap-3">
                      <div className="mt-0.5">{getIcon(notif.type)}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${getBadgeClass(notif.type)}`}>
                            {notif.title}
                          </span>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500">{notif.time}</span>
                        </div>
                        <p className="text-xs text-slate-650 dark:text-slate-300 font-medium leading-normal mb-2">
                          {notif.message}
                        </p>
                        {!notif.read && (
                          <button
                            onClick={() => markAsRead(notif.id)}
                            className="text-[10px] text-brand-blue-600 dark:text-brand-cyan-400 font-bold border border-brand-blue-500/20 dark:border-brand-cyan-400/20 px-2.5 py-1 rounded-lg hover:bg-brand-blue-500/5 transition"
                          >
                            Mark Read
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
