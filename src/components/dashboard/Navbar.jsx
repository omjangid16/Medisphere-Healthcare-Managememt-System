import React, { useState, useEffect } from 'react';
import { 
  Search, Bell, Sun, Moon, Languages, Type, 
  CloudSun, Volume2, VolumeX, Menu 
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import NotificationDropdown from './NotificationDropdown';

const Navbar = ({ onOpenCommandPalette, onMobileMenuToggle }) => {
  const { 
    theme, setTheme, 
    language, setLanguage, 
    fontSize, setFontSize, 
    screenReader, setScreenReader,
    notifications, user, t 
  } = useApp();
  
  const [notifOpen, setNotifOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [formattedDate, setFormattedDate] = useState('');
  
  const unreadCount = notifications.filter(n => !n.read).length;

  // Date Formatter
  useEffect(() => {
    const today = new Date();
    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    setFormattedDate(today.toLocaleDateString(undefined, options));
  }, []);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const cycleFontSize = () => {
    if (fontSize === 'normal') setFontSize('large');
    else if (fontSize === 'large') setFontSize('xlarge');
    else setFontSize('normal');
  };

  return (
    <header className="glass-panel rounded-3xl p-4 flex items-center justify-between mb-6 shadow-md border border-white/20 relative z-30">
      
      {/* Search Input Bar */}
      <div className="flex items-center gap-3 w-1/3 max-w-xs md:max-w-md">
        {/* Mobile Menu Icon */}
        <button 
          onClick={onMobileMenuToggle}
          className="lg:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800/40 cursor-pointer shrink-0"
        >
          <Menu size={20} />
        </button>

        <div 
          onClick={onOpenCommandPalette}
          className="hidden md:flex items-center gap-2 px-3 py-2 rounded-2xl bg-white/40 dark:bg-slate-950/40 border border-slate-200/60 dark:border-slate-800/80 w-full cursor-pointer hover:border-primary/50 dark:hover:border-secondary/50 transition-colors"
        >
          <Search size={16} className="text-slate-400 dark:text-slate-500 shrink-0" />
          <span className="text-xs text-slate-400 dark:text-slate-500 font-medium select-none grow">Search command menu...</span>
          <span className="text-[9px] font-bold text-slate-400 border border-slate-200 dark:border-slate-700 px-1 py-0.5 rounded shadow-sm shrink-0">Ctrl+K</span>
        </div>
      </div>

      {/* Right Controls Panel */}
      <div className="flex items-center gap-2.5 md:gap-4 shrink-0">
        
        {/* Weather widget */}
        <div className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-primary/5 to-teal-500/5 dark:from-primary/10 dark:to-teal-500/10 px-3.5 py-1.5 rounded-2xl border border-white/20 dark:border-white/5">
          <CloudSun className="text-amber-500 shrink-0" size={18} />
          <div className="text-left leading-none">
            <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">76°F • Sunny</span>
            <span className="block text-[8px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-0.5">{formattedDate}</span>
          </div>
        </div>

        {/* Accessibility Reader */}
        <button
          onClick={() => setScreenReader(!screenReader)}
          title="Toggle Screen Reader Narrations"
          className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
            screenReader 
              ? 'bg-amber-500/10 border-amber-500/30 text-amber-500 shadow-sm shadow-amber-500/10 animate-pulse' 
              : 'bg-white/40 dark:bg-slate-950/40 hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-500 border-slate-200/60 dark:border-slate-800/80'
          }`}
        >
          {screenReader ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>

        {/* Accessibility Font Size */}
        <button
          onClick={cycleFontSize}
          title="Toggle Text Sizes"
          className={`p-2.5 rounded-xl border bg-white/40 dark:bg-slate-950/40 hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-500 border-slate-200/60 dark:border-slate-800/80 cursor-pointer flex items-center justify-center gap-1 ${
            fontSize !== 'normal' ? 'border-[#0F4C81]/30 dark:border-secondary/30 text-primary dark:text-secondary' : ''
          }`}
        >
          <Type size={16} />
          <span className="text-[9px] font-extrabold uppercase shrink-0">
            {fontSize === 'normal' ? 'A' : fontSize === 'large' ? 'A+' : 'A++'}
          </span>
        </button>

        {/* Language Selection */}
        <div className="relative">
          <button
            onClick={() => setLangOpen(!langOpen)}
            className="p-2.5 rounded-xl border bg-white/40 dark:bg-slate-950/40 hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-500 border-slate-200/60 dark:border-slate-800/80 cursor-pointer flex items-center justify-center gap-1"
          >
            <Languages size={16} />
            <span className="text-[9px] font-extrabold uppercase shrink-0">{language}</span>
          </button>
          
          {langOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setLangOpen(false)} />
              <div className="absolute right-0 mt-2.5 w-32 glass-panel rounded-2xl border border-white/20 shadow-xl p-1 z-50 animate-scaleIn">
                {[
                  { code: 'en', label: 'English' },
                  { code: 'hi', label: 'Hindi (हिंदी)' }
                ].map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setLangOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs font-semibold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer ${
                      language === lang.code ? 'text-primary dark:text-secondary bg-primary/5 dark:bg-secondary/5 font-bold' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Theme Switcher */}
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl border bg-white/40 dark:bg-slate-950/40 hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-500 border-slate-200/60 dark:border-slate-800/80 cursor-pointer shrink-0"
        >
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="p-2.5 rounded-xl border bg-white/40 dark:bg-slate-950/40 hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-500 border-slate-200/60 dark:border-slate-800/80 cursor-pointer relative shrink-0"
          >
            <Bell size={16} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 border border-white dark:border-slate-900 text-[8px] font-bold text-white flex items-center justify-center shadow-md animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>
          
          <NotificationDropdown isOpen={notifOpen} onClose={() => setNotifOpen(false)} />
        </div>

        {/* Patient Profile Quick Summary */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800 shrink-0">
          <div className="w-8 h-8 rounded-xl bg-[#0F4C81] text-white flex items-center justify-center font-extrabold text-xs shadow-sm overflow-hidden shrink-0">
            {user?.avatar ? (
              <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <span>{user?.name ? user.name.split(' ').map(n=>n[0]).join('') : 'U'}</span>
            )}
          </div>
          <div className="hidden lg:block text-left leading-none">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{user?.name || 'User'}</span>
            <span className="block text-[8px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-0.5">PATIENT</span>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Navbar;
