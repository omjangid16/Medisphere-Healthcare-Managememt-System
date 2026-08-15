import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Monitor, Moon, Sun, Languages, Eye, HelpCircle, AlertTriangle, ArrowRight, User, Settings } from 'lucide-react';
import { useApp } from '../context/AppContext';

const CommandPalette = ({ isOpen, onClose, navigateTo }) => {
  const { theme, setTheme, language, setLanguage, fontSize, setFontSize, handleLogout, t } = useApp();
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  // Command database
  const commands = [
    { id: 'dashboard', title: 'Go to Dashboard', category: 'Navigation', icon: ArrowRight, action: () => navigateTo('dashboard') },
    { id: 'settings', title: 'Go to Settings', category: 'Navigation', icon: Settings, action: () => navigateTo('settings') },
    { id: 'appointments', title: 'Book / View Appointments', category: 'Navigation', icon: ArrowRight, action: () => navigateTo('appointments') },
    { id: 'reports', title: 'View Medical Reports', category: 'Navigation', icon: ArrowRight, action: () => navigateTo('reports') },
    { id: 'theme-dark', title: 'Switch to Dark Mode', category: 'Preferences', icon: Moon, action: () => setTheme('dark') },
    { id: 'theme-light', title: 'Switch to Light Mode', category: 'Preferences', icon: Sun, action: () => setTheme('light') },
    { id: 'lang-en', title: 'Set Language to English', category: 'Localization', icon: Languages, action: () => setLanguage('en') },
    { id: 'lang-hi', title: 'Set Language to Hindi (हिंदी)', category: 'Localization', icon: Languages, action: () => setLanguage('hi') },
    { id: 'font-normal', title: 'Set Font Size to Normal', category: 'Accessibility', icon: Eye, action: () => setFontSize('normal') },
    { id: 'font-large', title: 'Set Font Size to Large', category: 'Accessibility', icon: Eye, action: () => setFontSize('large') },
    { id: 'font-xlarge', title: 'Set Font Size to Extra Large', category: 'Accessibility', icon: Eye, action: () => setFontSize('xlarge') },
    { id: 'sos', title: 'TRIGGER EMERGENCY SOS ALERT', category: 'Emergency', icon: AlertTriangle, action: () => {
      const sosBtn = document.getElementById('sos-trigger');
      if (sosBtn) sosBtn.click();
    }},
    { id: 'logout', title: 'Log Out of Account', category: 'Account', icon: User, action: handleLogout }
  ];

  const filteredCommands = commands.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.category.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setSearch('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % filteredCommands.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action();
          onClose();
        }
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex]);

  // Adjust scroll position of active item
  useEffect(() => {
    if (listRef.current) {
      const activeEl = listRef.current.children[selectedIndex];
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [selectedIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[99999] flex items-start justify-center pt-[15vh] px-4">
          {/* Overlay background */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="w-full max-w-2xl glass-panel-heavy rounded-3xl overflow-hidden shadow-2xl z-10 border border-white/20"
          >
            {/* Input Bar */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-200 dark:border-slate-800">
              <Search className="text-slate-400 dark:text-slate-500 shrink-0" size={20} />
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Search command menu... (e.g. settings, language)"
                className="w-full bg-transparent outline-none text-slate-800 dark:text-slate-100 text-sm font-medium placeholder-slate-400 dark:placeholder-slate-500"
              />
              <span className="text-[10px] font-bold text-slate-400 border border-slate-200 dark:border-slate-700 px-1.5 py-0.5 rounded-md shrink-0 uppercase shadow-sm">ESC</span>
            </div>

            {/* Content List */}
            <div className="max-h-[350px] overflow-y-auto p-2" ref={listRef}>
              {filteredCommands.length > 0 ? (
                filteredCommands.map((command, idx) => {
                  const IconComponent = command.icon;
                  const isSelected = idx === selectedIndex;
                  return (
                    <div
                      key={command.id}
                      onClick={() => {
                        command.action();
                        onClose();
                      }}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl cursor-pointer transition-all duration-150 ${
                        isSelected 
                          ? 'bg-[#0F4C81] text-white shadow-lg' 
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-xl ${isSelected ? 'bg-white/10' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'}`}>
                          <IconComponent size={16} className={isSelected ? 'text-white' : ''} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold">{command.title}</p>
                          <span className={`text-[10px] uppercase font-bold tracking-wider ${isSelected ? 'text-white/60' : 'text-slate-400'}`}>{command.category}</span>
                        </div>
                      </div>
                      {isSelected && (
                        <span className="text-xs bg-white/20 text-white font-semibold px-2 py-0.5 rounded-md">Enter</span>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="py-12 text-center text-slate-400 dark:text-slate-500">
                  <HelpCircle className="mx-auto mb-2 opacity-50" size={32} />
                  <p className="text-sm font-medium">No commands found for "{search}"</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-slate-50/50 dark:bg-slate-900/30 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-400 dark:text-slate-500 font-medium">
              <div className="flex items-center gap-4">
                <span>Use <kbd className="font-bold border border-slate-200 dark:border-slate-800 px-1 py-0.5 rounded">↑↓</kbd> to navigate</span>
                <span><kbd className="font-bold border border-slate-200 dark:border-slate-800 px-1 py-0.5 rounded">Enter</kbd> to select</span>
              </div>
              <div>
                <span>Press <kbd className="font-bold border border-slate-200 dark:border-slate-800 px-1 py-0.5 rounded">Ctrl + K</kbd> anywhere</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
