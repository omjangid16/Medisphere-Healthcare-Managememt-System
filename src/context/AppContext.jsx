import React, { createContext, useState, useEffect, useContext } from 'react';

const AppContext = createContext();

// Language Translation Dictionaries
const translations = {
  en: {
    dashboard: "Dashboard",
    appointments: "Appointments",
    doctors: "Doctors",
    reports: "Medical Reports",
    prescriptions: "Prescriptions",
    insurance: "Insurance",
    payments: "Payments",
    messages: "Messages",
    settings: "Settings",
    logout: "Logout",
    welcomeBack: "Welcome Back",
    healthScore: "Daily Health Score",
    upcomingMedicines: "Upcoming Medicines",
    todayAppointments: "Today's Appointments",
    waterTracker: "Water Intake",
    heartRate: "Heart Rate",
    bloodPressure: "Blood Pressure",
    sleepTracker: "Sleep Tracker",
    exercise: "Exercise Progress",
    aiAssistant: "AI Health Assistant",
    sosButton: "EMERGENCY SOS",
    healthStreak: "Health Streak",
    profileComp: "Profile Completion",
    downloadReport: "Download Report",
    bookAppt: "Book Appointment",
    medicalHistory: "Medical History",
    emergencyContact: "Emergency Contact",
    voiceNav: "Voice Navigation",
    fontSize: "Font Size",
    darkMode: "Dark Mode",
    language: "Language",
    notifications: "Notifications",
    capsLock: "Caps Lock is ON",
    wrongCreds: "Invalid Email or Password",
  },
  hi: {
    dashboard: "डैशबोर्ड",
    appointments: "अपॉइंटमेंट",
    doctors: "डॉक्टर",
    reports: "मेडिकल रिपोर्ट",
    prescriptions: "पर्चे",
    insurance: "बीमा",
    payments: "भुगतान",
    messages: "संदेश",
    settings: "सेटिंग्स",
    logout: "लॉगआउट",
    welcomeBack: "आपका स्वागत है",
    healthScore: "दैनिक स्वास्थ्य स्कोर",
    upcomingMedicines: "आने वाली दवाएं",
    todayAppointments: "आज के अपॉइंटमेंट",
    waterTracker: "पानी की मात्रा",
    heartRate: "दिल की धड़कन",
    bloodPressure: "रक्तचाप",
    sleepTracker: "नींद का ट्रैकर",
    exercise: "व्यायाम प्रगति",
    aiAssistant: "एआई स्वास्थ्य सहायक",
    sosButton: "आपातकालीन एसओएस",
    healthStreak: "स्वास्थ्य स्ट्रीक",
    profileComp: "प्रोफ़ाइल पूर्णता",
    downloadReport: "रिपोर्ट डाउनलोड करें",
    bookAppt: "अपॉइंटमेंट बुक करें",
    medicalHistory: "चिकित्सा इतिहास",
    emergencyContact: "आपातकालीन संपर्क",
    voiceNav: "आवाज नेविगेशन",
    fontSize: "अक्षर का आकार",
    darkMode: "डार्क मोड",
    language: "भाषा",
    notifications: "सूचनाएं",
    capsLock: "कैप्स लॉक चालू है",
    wrongCreds: "अमान्य ईमेल या पासवर्ड"
  }
};

const DEFAULT_USER = {
  name: "Alex Carter",
  email: "user@medisphere.com",
  dob: "1994-06-18",
  gender: "Male",
  phone: "+1 (555) 382-9102",
  bloodGroup: "O+",
  allergies: "Peanuts, Penicillin",
  existingConditions: "Mild Seasonal Asthma",
  emergencyContact: "Sarah Carter (+1 555-382-9103)",
  avatar: null,
  healthScore: 84,
  streak: 5,
};

export const AppProvider = ({ children }) => {
  // Theme State
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  // Language State
  const [language, setLanguage] = useState(() => localStorage.getItem('language') || 'en');
  // Accessibility Font size scale: 'normal' (16px/1rem), 'large' (1.15rem), 'xlarge' (1.3rem)
  const [fontSize, setFontSize] = useState(() => localStorage.getItem('fontSize') || 'normal');
  // Screen Reader Accessibility voice trigger
  const [screenReader, setScreenReader] = useState(false);

  // Authentication State
  const [user, setUser] = useState(null); // Defaults to null for login demo
  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const saved = localStorage.getItem('registered_users');
    return saved ? JSON.parse(saved) : [DEFAULT_USER];
  });

  // Notifications State
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'medicine', text: 'Reminder: Take your Amoxicillin at 12:00 PM', time: '10m ago', read: false },
    { id: 2, type: 'appointment', text: 'Appointment with Dr. Sarah Patel at 3:00 PM today', time: '1h ago', read: false },
    { id: 3, type: 'message', text: 'New message from Dr. Sarah Patel: "Please check your report"', time: '2h ago', read: true },
    { id: 4, type: 'report', text: 'Your Blood Panel lab reports are ready to view', time: '1d ago', read: true },
  ]);

  // Health trackers
  const [waterIntake, setWaterIntake] = useState(1250); // ml
  const [mood, setMood] = useState('Good'); // Excellent, Good, Normal, Bad
  const [streakCount, setStreakCount] = useState(5);
  const [voiceNavActive, setVoiceNavActive] = useState(false);

  // Apply Theme to body tag
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Apply Font Size to html element
  useEffect(() => {
    const root = window.document.documentElement;
    root.style.fontSize = fontSize === 'normal' ? '16px' : fontSize === 'large' ? '18px' : '20px';
    localStorage.setItem('fontSize', fontSize);
  }, [fontSize]);

  // Translate helper function
  const t = (key) => {
    return translations[language][key] || translations['en'][key] || key;
  };

  // Add notification helper
  const addNotification = (type, text) => {
    setNotifications(prev => [
      { id: Date.now(), type, text, time: 'Just now', read: false },
      ...prev
    ]);
  };

  // Mark all notifications as read
  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Text-To-Speech Narrator for Accessibility
  const speakText = (text) => {
    if (!screenReader || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'hi' ? 'hi-IN' : 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  // Log out function
  const handleLogout = () => {
    setUser(null);
    speakText("Logged out successfully");
  };

  const API_URL = 'http://localhost:8000/api';

  const loginUser = async (email, password) => {
    try {
      const response = await fetch(`${API_URL}/login.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (data.success) {
        setUser(data.user);
        speakText(`Welcome back, ${data.user.name}`);
        return { success: true };
      } else {
        alert(data.message || "Invalid credentials");
        return { success: false };
      }
    } catch (error) {
      console.error("Login API error:", error);
      alert("Unable to connect to the login API. Make sure your local PHP server is running.");
      return { success: false };
    }
  };

  const registerUser = async (userData) => {
    const payload = {
      ...DEFAULT_USER,
      ...userData,
      healthScore: 75,
      streak: 1,
    };
    try {
      const response = await fetch(`${API_URL}/register.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (data.success) {
        setUser(data.user);
        speakText(`Registration successful. Welcome to MediSphere, ${data.user.name}`);
        return true;
      } else {
        alert(data.message || "Registration failed");
        return false;
      }
    } catch (error) {
      console.error("Registration API error:", error);
      alert("Unable to connect to the registration API. Make sure your local PHP server is running.");
      return false;
    }
  };

  const updateProfile = async (name, email, phone) => {
    if (!user?.id) return false;
    try {
      const response = await fetch(`${API_URL}/update_profile.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id: user.id, name, email, phone }),
      });
      const data = await response.json();
      if (data.success) {
        setUser(prev => ({
          ...prev,
          name,
          email,
          phone
        }));
        return true;
      } else {
        alert(data.message || "Failed to update profile");
        return false;
      }
    } catch (error) {
      console.error("Profile update error:", error);
      alert("Error connecting to profile update API.");
      return false;
    }
  };

  return (
    <AppContext.Provider value={{
      theme,
      setTheme,
      language,
      setLanguage,
      fontSize,
      setFontSize,
      screenReader,
      setScreenReader,
      user,
      setUser,
      loginUser,
      registerUser,
      updateProfile,
      notifications,
      setNotifications,
      addNotification,
      markAllRead,
      waterIntake,
      setWaterIntake,
      mood,
      setMood,
      streakCount,
      setStreakCount,
      voiceNavActive,
      setVoiceNavActive,
      speakText,
      handleLogout,
      t
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
