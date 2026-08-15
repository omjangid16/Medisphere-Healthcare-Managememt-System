import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Bell, Shield, Smartphone, Fingerprint, Languages, 
  Trash2, Plus, CheckCircle2, AlertTriangle, ShieldAlert 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const Settings = () => {
  const { 
    user, setUser, 
    theme, setTheme, 
    language, setLanguage, 
    fontSize, setFontSize, 
    updateProfile,
    addNotification, speakText, t 
  } = useApp();

  const [activeSubTab, setActiveSubTab] = useState('profile');
  const [profileName, setProfileName] = useState(user?.name || 'Alex Carter');
  const [profilePhone, setProfilePhone] = useState(user?.phone || '+1 (555) 382-9102');
  const [profileEmail, setProfileEmail] = useState(user?.email || 'user@medisphere.com');
  const [biometricsEnabled, setBiometricsEnabled] = useState(true);
  const [wearables, setWearables] = useState([
    { id: 1, name: 'Apple Watch Series 9', connected: true },
    { id: 2, name: 'Fitbit Charge 6', connected: false }
  ]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    const success = await updateProfile(profileName, profileEmail, profilePhone);
    if (success) {
      addNotification('report', 'Profile changes saved successfully to database.');
      speakText("Profile details updated");
      alert("Profile settings have been saved to the database!");
    }
  };

  const toggleWearable = (id) => {
    setWearables(prev => prev.map(w => {
      if (w.id === id) {
        const nextConnected = !w.connected;
        speakText(`${w.name} ${nextConnected ? 'connected' : 'disconnected'}`);
        addNotification('report', `${w.name} is now ${nextConnected ? 'paired with MediSphere' : 'unpaired'}.`);
        return { ...w, connected: nextConnected };
      }
      return w;
    }));
  };

  const handleDeleteAccount = () => {
    speakText("Account deleted");
    alert("Mock Action: Your account has been permanently marked for deletion.");
    setShowDeleteModal(false);
    setUser(null);
    window.location.reload();
  };

  const settingsTabs = [
    { id: 'profile', name: 'Profile Details', icon: User },
    { id: 'biometrics', name: 'Biometrics Security', icon: Fingerprint },
    { id: 'devices', name: 'Connected Devices', icon: Smartphone },
    { id: 'localization', name: 'Language & Theme', icon: Languages },
    { id: 'delete', name: 'Danger Zone', icon: Trash2, danger: true }
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-6 text-left min-h-screen">
      
      {/* Settings Navigation Column */}
      <div className="w-full lg:w-1/4 shrink-0">
        <GlassCard className="p-4 border border-white/20 flex flex-col gap-1" animate={true} delay={0.05}>
          {settingsTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  if (tab.id === 'delete') {
                    setShowDeleteModal(true);
                  } else {
                    setActiveSubTab(tab.id);
                  }
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl cursor-pointer text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-[#0F4C81] text-white shadow-md'
                    : tab.danger
                    ? 'text-red-500 hover:bg-red-500/10'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100/70 dark:hover:bg-slate-800/40'
                }`}
              >
                <Icon size={16} />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </GlassCard>
      </div>

      {/* Settings Action Content Column */}
      <div className="w-full lg:w-3/4">
        <AnimatePresence mode="wait">
          
          {/* PROFILE DETAILS TAB */}
          {activeSubTab === 'profile' && (
            <motion.div
              key="profile-tab"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <GlassCard className="p-6 border border-white/20 text-left" animate={false}>
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-5 pb-2.5 border-b border-slate-200/50 dark:border-slate-800/40">Profile Settings</h3>
                <form onSubmit={handleProfileSave} className="space-y-4 max-w-md">
                  <Input 
                    label="Edit Name"
                    value={profileName}
                    onChange={(e)=>setProfileName(e.target.value)}
                    required
                  />
                  <Input 
                    label="Edit Email Address"
                    value={profileEmail}
                    type="email"
                    onChange={(e)=>setProfileEmail(e.target.value)}
                    required
                  />
                  <Input 
                    label="Edit Phone Number"
                    value={profilePhone}
                    type="tel"
                    onChange={(e)=>setProfilePhone(e.target.value)}
                    required
                  />
                  
                  <div className="pt-2">
                    <Button variant="primary" type="submit" className="text-xs">
                      Save Profile Changes
                    </Button>
                  </div>
                </form>
              </GlassCard>
            </motion.div>
          )}

          {/* BIOMETRICS SECURITY */}
          {activeSubTab === 'biometrics' && (
            <motion.div
              key="biometrics-tab"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <GlassCard className="p-6 border border-white/20" animate={false}>
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-5 pb-2.5 border-b border-slate-200/50 dark:border-slate-800/40">Biometric Credentials</h3>
                <div className="space-y-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <div className="flex items-center justify-between p-4 rounded-2xl border border-white/20 bg-white/40 dark:bg-slate-950/20">
                    <div className="flex items-start gap-3">
                      <Fingerprint className="text-[#7C3AED] shrink-0 mt-0.5" size={20} />
                      <div className="text-left">
                        <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200">Biometric Scanning Authentication</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">Use fingerprint / Face ID for instant login overrides.</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer select-none">
                      <input 
                        type="checkbox" 
                        checked={biometricsEnabled}
                        onChange={() => {
                          setBiometricsEnabled(!biometricsEnabled);
                          speakText(`Biometric login ${!biometricsEnabled ? 'enabled' : 'disabled'}`);
                        }}
                        className="sr-only peer" 
                      />
                      <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-800 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-[#4FD1C5]"></div>
                    </label>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          )}

          {/* CONNECTED WEARABLE DEVICES */}
          {activeSubTab === 'devices' && (
            <motion.div
              key="devices-tab"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <GlassCard className="p-6 border border-white/20" animate={false}>
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-5 pb-2.5 border-b border-slate-200/50 dark:border-slate-800/40">Wearable Devices</h3>
                <div className="space-y-3">
                  {wearables.map((device) => (
                    <div 
                      key={device.id}
                      className="p-4 rounded-2xl border border-white/20 bg-white/40 dark:bg-slate-950/20 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <Smartphone className="text-slate-400" size={18} />
                        <div className="text-left">
                          <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200">{device.name}</h4>
                          <span className={`text-[9px] font-bold ${device.connected ? 'text-emerald-500':'text-slate-400'}`}>
                            {device.connected ? 'Active Connection':'Not Connected'}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => toggleWearable(device.id)}
                        className={`text-[10px] font-extrabold px-3 py-1.5 rounded-xl border transition-colors cursor-pointer ${
                          device.connected 
                            ? 'bg-transparent border-red-500/30 text-red-500 hover:bg-red-500/10' 
                            : 'bg-[#0F4C81] text-white hover:bg-[#135c98] border-transparent'
                        }`}
                      >
                        {device.connected ? 'Disconnect' : 'Connect'}
                      </button>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          )}

          {/* LOCALIZATION & THEME */}
          {activeSubTab === 'localization' && (
            <motion.div
              key="localization-tab"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <GlassCard className="p-6 border border-white/20" animate={false}>
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-5 pb-2.5 border-b border-slate-200/50 dark:border-slate-800/40">Theme & Language</h3>
                <div className="space-y-6 max-w-sm">
                  {/* Theme Select */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-2 pl-1">Preferred Theme Mode</label>
                    <div className="grid grid-cols-2 gap-4">
                      {['light', 'dark'].map(m => (
                        <button
                          key={m}
                          onClick={() => setTheme(m)}
                          className={`py-3 rounded-2xl border font-bold text-xs uppercase cursor-pointer transition-all ${
                            theme === m 
                              ? 'bg-[#0F4C81] text-white border-primary shadow-md' 
                              : 'bg-transparent border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-850'
                          }`}
                        >
                          {m} Theme
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Language Select */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-2 pl-1">System Language</label>
                    <select
                      value={language}
                      onChange={(e)=>setLanguage(e.target.value)}
                      className="glass-input w-full px-4 py-3 rounded-2xl text-xs font-semibold text-slate-700 dark:text-slate-350 bg-transparent border-slate-200 dark:border-slate-800 outline-none"
                    >
                      <option value="en">English (US)</option>
                      <option value="hi">Hindi (हिंदी)</option>
                    </select>
                  </div>

                  {/* Accessibility Font Size Select */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-2 pl-1">Accessibility Font Zoom</label>
                    <select
                      value={fontSize}
                      onChange={(e)=>setFontSize(e.target.value)}
                      className="glass-input w-full px-4 py-3 rounded-2xl text-xs font-semibold text-slate-700 dark:text-slate-350 bg-transparent border-slate-200 dark:border-slate-800 outline-none"
                    >
                      <option value="normal">Normal (100%)</option>
                      <option value="large">Large (115%)</option>
                      <option value="xlarge">Extra Large (130%)</option>
                    </select>
                  </div>

                </div>
              </GlassCard>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* Delete Account Modal Dialog */}
      <AnimatePresence>
        {showDeleteModal && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDeleteModal(false)}
              className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              className="w-full max-w-sm glass-panel-heavy rounded-3xl p-6 relative z-10 border border-red-500/20 shadow-2xl text-center"
            >
              <div className="w-12 h-12 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center mx-auto mb-3">
                <ShieldAlert size={24} />
              </div>
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-2">Delete Patient Profile?</h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mb-6">
                This action is irreversible. All medical records, histories, and wearable pairings will be immediately erased.
              </p>
              
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1 text-xs" onClick={()=>setShowDeleteModal(false)}>Cancel</Button>
                <button 
                  onClick={handleDeleteAccount}
                  className="flex-1 text-xs py-2.5 rounded-2xl bg-red-500 hover:bg-red-600 text-white font-bold transition-all shadow-md"
                >
                  Delete Profile
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Settings;
