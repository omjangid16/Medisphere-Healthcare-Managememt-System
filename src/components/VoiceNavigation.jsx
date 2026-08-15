import React, { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Volume2, HelpCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

const VoiceNavigation = ({ navigateTo }) => {
  const { 
    voiceNavActive, 
    setVoiceNavActive, 
    theme, 
    setTheme, 
    language, 
    setLanguage, 
    speakText, 
    t 
  } = useApp();
  const [transcript, setTranscript] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Check Speech Recognition support
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.warn("Speech recognition is not supported in this browser.");
      return;
    }

    const rec = new SpeechRecognition();
    rec.continuous = true;
    rec.interimResults = false;
    rec.lang = language === 'hi' ? 'hi-IN' : language === 'gu' ? 'gu-IN' : 'en-US';

    rec.onstart = () => {
      setIsListening(true);
      speakText(language === 'hi' ? 'वॉइस कमांड सक्रिय' : language === 'gu' ? 'વોઇસ કમાન્ડ સક્રિય' : 'Voice navigation active. Say a command.');
    };

    rec.onresult = (event) => {
      const lastIndex = event.results.length - 1;
      const resultText = event.results[lastIndex][0].transcript.trim().toLowerCase();
      setTranscript(resultText);
      processCommand(resultText);
    };

    rec.onend = () => {
      setIsListening(false);
      // Restart if voice nav is still globally active
      if (voiceNavActive) {
        try {
          rec.start();
        } catch (e) {
          console.error(e);
        }
      }
    };

    rec.onerror = (e) => {
      console.error("Speech recognition error", e);
      setIsListening(false);
    };

    recognitionRef.current = rec;

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, [voiceNavActive, language]);

  // Restart recognition if voiceNavActive state is changed
  useEffect(() => {
    if (!recognitionRef.current) return;

    if (voiceNavActive) {
      try {
        recognitionRef.current.start();
      } catch (err) {
        console.error(err);
      }
    } else {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  }, [voiceNavActive]);

  const processCommand = (cmd) => {
    console.log("Processing voice command:", cmd);
    
    // Hindi translation maps for basic routing
    const commandsMap = {
      // Routing commands
      dashboard: ['dashboard', 'डेसबोर्ड', 'go to dashboard', 'होम', 'home'],
      settings: ['settings', 'सेटिंग्स', 'go to settings', 'सेटिंग'],
      appointments: ['appointments', 'अपॉइंटमेंट', 'appointments tab', 'डॉक्टर बुक'],
      reports: ['reports', 'medical reports', 'रिपोर्ट', 'मेडिकल रिपोर्ट'],
      
      // Theme commands
      dark: ['dark mode', 'डार्क मोड', 'dark', 'रात का मोड', 'night mode'],
      light: ['light mode', 'लाइट मोड', 'light', 'दिन का मोड', 'day mode'],
      
      // Language commands
      en: ['english', 'अंग्रेजी', 'set english', 'अंग्रेजी भाषा'],
      hi: ['hindi', 'हिंदी', 'set hindi', 'हिंदी language'],
      
      // Emergency commands
      sos: ['emergency', 'sos', 'आपातकाल', 'help', 'मदद']
    };

    const matchCommand = (key) => commandsMap[key].some(phrase => cmd.includes(phrase));

    if (matchCommand('dashboard')) {
      navigateTo('dashboard');
      speakText("Navigating to Dashboard");
    } else if (matchCommand('settings')) {
      navigateTo('settings');
      speakText("Navigating to Settings");
    } else if (matchCommand('appointments')) {
      navigateTo('appointments');
      speakText("Opening Appointments");
    } else if (matchCommand('reports')) {
      navigateTo('reports');
      speakText("Opening Medical Reports");
    } else if (matchCommand('dark')) {
      setTheme('dark');
      speakText("Dark mode enabled");
    } else if (matchCommand('light')) {
      setTheme('light');
      speakText("Light mode enabled");
    } else if (matchCommand('en')) {
      setLanguage('en');
      speakText("Language set to English");
    } else if (matchCommand('hi')) {
      setLanguage('hi');
      speakText("भाषा बदलकर हिंदी की गई");
    } else if (matchCommand('sos')) {
      speakText("Warning: Triggering Emergency SOS panel!");
      const sosBtn = document.getElementById('sos-trigger');
      if (sosBtn) {
        sosBtn.click();
      }
    } else {
      // Unrecognized fallback speech
      speakText(language === 'hi' ? 'कमांड समझ नहीं आया' : "Command not recognized. Try saying Dashboard, Settings, or Dark Mode.");
    }
  };

  const toggleVoiceNav = () => {
    setVoiceNavActive(!voiceNavActive);
  };

  return (
    <div className="fixed bottom-24 right-6 z-[999]">
      <div className="relative">
        {/* Floating helper bubble */}
        <AnimatePresence>
          {showTooltip && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="absolute bottom-16 right-0 w-64 p-4 glass-panel rounded-2xl shadow-xl border border-white/20 text-xs text-slate-600 dark:text-slate-300"
            >
              <div className="flex items-center gap-1.5 font-bold text-primary dark:text-secondary mb-1.5">
                <Volume2 size={14} />
                <span>Voice Controls</span>
              </div>
              <p className="mb-2">Click microphone and speak keywords to navigate:</p>
              <ul className="space-y-1 font-semibold">
                <li>• "Dashboard" / "Settings"</li>
                <li>• "Dark Mode" / "Light Mode"</li>
                <li>• "English" / "Hindi"</li>
                <li>• "Emergency" / "SOS"</li>
              </ul>
              {transcript && (
                <div className="mt-2.5 pt-2 border-t border-slate-200 dark:border-slate-800 text-[10px]">
                  <span className="text-slate-400 font-medium">Last heard:</span>
                  <span className="block italic text-primary dark:text-secondary mt-0.5">"{transcript}"</span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Button */}
        <div className="flex gap-2 items-center">
          <button
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            onClick={toggleVoiceNav}
            className={`p-4 rounded-full border shadow-xl flex items-center justify-center cursor-pointer transition-all duration-300 ${
              isListening
                ? 'bg-red-500 border-red-400 text-white voice-active'
                : voiceNavActive 
                ? 'bg-secondary border-secondary/50 text-[#083154]' 
                : 'bg-glass-light hover:bg-[#0F4C81] dark:bg-glass-dark dark:hover:bg-[#4FD1C5] hover:text-white dark:hover:text-[#083154] text-slate-500 border-white/20'
            }`}
          >
            {isListening ? (
              <Mic className="animate-pulse" size={20} />
            ) : voiceNavActive ? (
              <Mic size={20} />
            ) : (
              <MicOff size={20} />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VoiceNavigation;
