import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, X, HeartPulse } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Sidebar from '../components/dashboard/Sidebar';
import Navbar from '../components/dashboard/Navbar';

const DashboardLayout = ({ children, activeTab, onTabChange, onOpenCommandPalette }) => {
  const { handleLogout, t } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);

  const menuItems = [
    { id: 'dashboard', name: t('dashboard') },
    { id: 'appointments', name: t('appointments') },
    { id: 'doctors', name: t('doctors') },
    { id: 'reports', name: t('reports') },
    { id: 'prescriptions', name: t('prescriptions') },
    { id: 'insurance', name: t('insurance') },
    { id: 'payments', name: t('payments') },
    { id: 'messages', name: t('messages') },
    { id: 'settings', name: t('settings') }
  ];

  const handleMobileTabClick = (tabId) => {
    onTabChange(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-darkBg transition-colors duration-300 flex overflow-hidden">
      
      {/* Curved Sidebar Navigation - Visible on desktop */}
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={onTabChange} 
        isExpanded={isSidebarExpanded} 
        setIsExpanded={setIsSidebarExpanded} 
      />

      {/* Main Content Area Container */}
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 p-6 ${isSidebarExpanded ? 'lg:pl-[286px]' : 'lg:pl-[111px]'}`}>
        
        {/* Header Bar */}
        <Navbar 
          onOpenCommandPalette={onOpenCommandPalette} 
          onMobileMenuToggle={() => setMobileMenuOpen(true)}
        />

        {/* Dynamic child view scroll wrapper */}
        <main className="flex-1 overflow-y-auto pr-1">
          {children}
        </main>
      </div>

      {/* Mobile Drawer Menu Sidebar */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Dark blur overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 lg:hidden"
            />

            {/* Menu Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 left-0 bottom-0 w-72 glass-panel-heavy z-50 p-6 flex flex-col justify-between border-r border-white/20 shadow-2xl lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-8 pb-3 border-b border-slate-200/50 dark:border-slate-800/40">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#0F4C81] to-[#4FD1C5] flex items-center justify-center">
                      <HeartPulse className="text-white animate-heartbeat" size={16} />
                    </div>
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-100">MediSphere</span>
                  </div>
                  <button 
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/40 text-slate-500 hover:text-slate-700 cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Mobile Menu Options */}
                <nav className="space-y-1">
                  {menuItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleMobileTabClick(item.id)}
                      className={`w-full flex items-center px-4 py-3 rounded-2xl cursor-pointer text-xs font-bold text-left transition-all ${
                        activeTab === item.id 
                          ? 'bg-[#0F4C81] text-white shadow-md' 
                          : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100/60 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      {item.name}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Logout Button Mobile */}
              <div className="border-t border-slate-200/50 dark:border-slate-800/40 pt-4">
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2.5 py-3 rounded-2xl bg-red-500/10 text-red-500 font-bold text-xs hover:bg-red-500/20 cursor-pointer"
                >
                  <LogOut size={16} />
                  <span>{t('logout')}</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
};

export default DashboardLayout;
