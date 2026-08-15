import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Calendar, UserCheck, FileText, Pill,
  Shield, CreditCard, MessageSquare, Settings, LogOut,
  ChevronLeft, ChevronRight, HeartPulse
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const Sidebar = ({ activeTab, onTabChange, isExpanded, setIsExpanded }) => {
  const { handleLogout, t } = useApp();

  const menuItems = [
    { id: 'dashboard', name: t('dashboard'), icon: LayoutDashboard },
    { id: 'appointments', name: t('appointments'), icon: Calendar },
    { id: 'doctors', name: t('doctors'), icon: UserCheck },
    { id: 'reports', name: t('reports'), icon: FileText },
    { id: 'prescriptions', name: t('prescriptions'), icon: Pill },
    { id: 'insurance', name: t('insurance'), icon: Shield },
    { id: 'payments', name: t('payments'), icon: CreditCard },
    { id: 'messages', name: t('messages'), icon: MessageSquare },
    { id: 'settings', name: t('settings'), icon: Settings }
  ];

  const sidebarVariants = {
    expanded: { width: '260px' },
    collapsed: { width: '85px' }
  };

  return (
    <motion.aside
      initial="expanded"
      animate={isExpanded ? "expanded" : "collapsed"}
      variants={sidebarVariants}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-6 left-6 bottom-6 z-50 hidden lg:flex flex-col justify-between py-6 rounded-3xl glass-panel border border-white/20 shadow-2xl"
    >
      {/* Sidebar Toggle Arrow */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="absolute -right-1 top-8 w-6 h-6 rounded-full bg-[#0F4C81] hover:bg-[#135c98] text-white flex items-center justify-center border border-white/20 cursor-pointer shadow-md z-50 transition-colors"
      >
        {isExpanded ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
      </button>

      {/* Brand Header */}
      <div className="px-5 mb-8 flex items-center gap-3 overflow-hidden">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#0F4C81] to-[#4FD1C5] flex items-center justify-center shrink-0 shadow-md">
          <HeartPulse className="text-white animate-heartbeat" size={20} />
        </div>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
          >
            <h1 className="text-base font-bold text-slate-800 dark:text-slate-100 leading-none">MediSphere</h1>
            <span className="text-[8px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mt-0.5">HEALTH TECH</span>
          </motion.div>
        )}
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-3 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl cursor-pointer text-left transition-all relative overflow-hidden group ${isActive
                  ? 'text-white'
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100/70 dark:hover:bg-slate-800/40 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
            >
              {/* Highlight background pill */}
              {isActive && (
                <motion.div
                  layoutId="activePill"
                  className="absolute inset-0 bg-gradient-to-r from-[#0F4C81] to-[#1a64a3] dark:from-[#4FD1C5]/80 dark:to-[#4FD1C5]/60 z-0 shadow-lg"
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                />
              )}

              <div className={`relative z-10 shrink-0 ${isActive && 'dark:text-[#083154]'}`}>
                <Icon size={20} className="transition-transform group-hover:scale-110 duration-200" />
              </div>

              {isExpanded && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className={`text-xs font-semibold relative z-10 ${isActive ? 'dark:text-[#083154]' : ''}`}
                >
                  {item.name}
                </motion.span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Sidebar Footer (Logout) */}
      <div className="px-3 border-t border-slate-200/50 dark:border-slate-800/40 pt-4">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-slate-500 dark:text-slate-400 hover:bg-red-500/10 hover:text-red-500 transition-colors cursor-pointer"
        >
          <LogOut size={20} />
          {isExpanded && <span className="text-xs font-semibold">{t('logout')}</span>}
        </button>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
