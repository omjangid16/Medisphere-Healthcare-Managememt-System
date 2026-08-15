import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Fingerprint, ScanFace, CheckCircle2, ShieldAlert, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const BiometricModal = ({ isOpen, onClose, onSuccess, type = 'fingerprint' }) => {
  const { speakText, t } = useApp();
  const [scanState, setScanState] = useState('idle'); // idle, scanning, success, error
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setScanState('idle');
      setProgress(0);
      return;
    }

    setScanState('scanning');
    speakText(type === 'fingerprint' ? "Place your finger on the sensor" : "Look at the camera for Face identification");

    let interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setScanState('success');
          speakText("Biometrics authenticated successfully");
          setTimeout(() => {
            onSuccess();
          }, 1200);
          return 100;
        }
        return prev + 8;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [isOpen, type]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-full max-w-sm glass-panel-heavy rounded-3xl p-8 text-center relative z-10 border border-white/20 shadow-2xl"
          >
            {/* Close Button */}
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
            >
              <X size={20} />
            </button>

            {/* Scanning graphic */}
            <div className="relative mx-auto w-32 h-32 flex items-center justify-center mb-6">
              {/* Radial Progress Ring */}
              <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="58"
                  className="stroke-slate-200 dark:stroke-slate-800"
                  strokeWidth="4"
                  fill="transparent"
                />
                <motion.circle
                  cx="64"
                  cy="64"
                  r="58"
                  className="stroke-primary dark:stroke-secondary"
                  strokeWidth="4"
                  fill="transparent"
                  strokeDasharray={2 * Math.PI * 58}
                  strokeDashoffset={2 * Math.PI * 58 * (1 - progress / 100)}
                  transition={{ ease: "easeInOut" }}
                />
              </svg>

              {/* Pulsing Hologram background */}
              <div className={`absolute inset-4 rounded-full flex items-center justify-center transition-colors duration-500 ${
                scanState === 'success' ? 'bg-emerald-500/10' : 'bg-primary/5 dark:bg-secondary/5 animate-pulse'
              }`}>
                {scanState === 'success' ? (
                  <CheckCircle2 size={54} className="text-emerald-500 animate-bounce" />
                ) : type === 'fingerprint' ? (
                  <Fingerprint size={54} className="text-primary dark:text-secondary animate-pulse" />
                ) : (
                  <ScanFace size={54} className="text-primary dark:text-secondary animate-pulse" />
                )}
              </div>

              {/* Scanning Holographic Laser Line */}
              {scanState === 'scanning' && (
                <motion.div
                  initial={{ top: '15%' }}
                  animate={{ top: '80%' }}
                  transition={{ duration: 1.5, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
                  className="absolute left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-[#7C3AED] to-transparent shadow-[0_0_8px_rgba(124,58,237,0.8)]"
                />
              )}
            </div>

            {/* Title / Description */}
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">
              {scanState === 'scanning' && (type === 'fingerprint' ? 'Scanning Fingerprint...' : 'Recognizing Face...')}
              {scanState === 'success' && 'Verification Complete'}
              {scanState === 'idle' && 'Ready to Scan'}
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mb-6">
              {scanState === 'scanning' && `${progress}% analyzed`}
              {scanState === 'success' && 'Redirecting to your medical panel...'}
              {scanState === 'idle' && 'Waiting for input'}
            </p>

            {/* Status indicators */}
            <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700"></span>
              <span>Protected by End-to-End Encryption</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BiometricModal;
