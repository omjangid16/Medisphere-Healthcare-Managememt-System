import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Pill, Calendar, MessageSquare, FileText, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const NotificationDropdown = ({ isOpen, onClose }) => {
  const { notifications, markAllRead, t } = useApp();

  const iconMap = {
    medicine: { icon: Pill, bg: 'bg-amber-100 text-amber-500 dark:bg-amber-500/10' },
    appointment: { icon: Calendar, bg: 'bg-[#0F4C81]/10 text-[#0F4C81] dark:bg-primary/20 dark:text-[#4FD1C5]' },
    message: { icon: MessageSquare, bg: 'bg-[#7C3AED]/10 text-[#7C3AED] dark:bg-accent/20' },
    report: { icon: FileText, bg: 'bg-emerald-100 text-emerald-500 dark:bg-emerald-500/10' }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay to catch clicks */}
          <div className="fixed inset-0 z-40" onClick={onClose} />
          
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-3 w-80 sm:w-96 glass-panel-heavy rounded-3xl z-50 p-4 border border-white/20 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800/40 pb-3 mb-2 px-1">
              <div className="flex items-center gap-2">
                <Bell size={18} className="text-primary dark:text-secondary" />
                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">{t('notifications')}</h4>
                {unreadCount > 0 && (
                  <span className="text-[10px] font-extrabold bg-[#7C3AED] text-white px-2 py-0.5 rounded-full">
                    {unreadCount} New
                  </span>
                )}
              </div>
              {unreadCount > 0 && (
                <button 
                  onClick={markAllRead}
                  className="text-[10px] font-bold text-[#0F4C81] dark:text-[#4FD1C5] flex items-center gap-1 hover:underline cursor-pointer"
                >
                  <Check size={12} />
                  Mark all read
                </button>
              )}
            </div>

            {/* Notifications List */}
            <div className="max-h-[300px] overflow-y-auto space-y-1.5 pr-1">
              {notifications.length > 0 ? (
                notifications.map((notif) => {
                  const Icon = iconMap[notif.type]?.icon || Bell;
                  const colors = iconMap[notif.type] || { bg: 'bg-slate-100' };
                  return (
                    <div 
                      key={notif.id}
                      className={`flex gap-3 p-3 rounded-2xl transition-all relative ${
                        notif.read ? 'opacity-70 hover:opacity-100 bg-transparent' : 'bg-white/40 dark:bg-slate-800/30'
                      }`}
                    >
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${colors.bg}`}>
                        <Icon size={16} />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 leading-snug">{notif.text}</p>
                        <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 mt-1 block">{notif.time}</span>
                      </div>
                      {!notif.read && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] absolute right-3 top-4" />
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="py-8 text-center text-slate-400 dark:text-slate-500">
                  <Bell size={24} className="mx-auto mb-1.5 opacity-40" />
                  <p className="text-xs font-medium">All caught up!</p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default NotificationDropdown;
