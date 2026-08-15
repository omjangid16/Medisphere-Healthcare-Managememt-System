import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Activity, ShieldCheck, HeartPulse, Brain, Plus, Calendar, AlertCircle, Fingerprint, ShieldAlert, Sparkles, CheckCircle2 } from 'lucide-react';
import { loginSchema, checkPasswordStrength } from '../utils/validation';
import { useApp } from '../context/AppContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import GlassCard from '../components/ui/GlassCard';
import BiometricModal from '../components/auth/BiometricModal';

// Animated Count Up Component
const CountUp = ({ to, duration = 1.5, suffix = '' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    const startValue = 0;
    
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * (to - startValue) + startValue));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [to, duration]);

  return <span>{count}{suffix}</span>;
};

// Health Tips Database
const HEALTH_TIPS = [
  "Drink at least 3 liters of water daily to maintain cognitive function.",
  "Taking a 5-minute stretch break every hour reduces strain on your spine.",
  "Aim for 7 to 8 hours of uninterrupted sleep to boost immune health.",
  "A balanced breakfast regulates blood sugar levels and sustains energy.",
  "Regular brisk walks reduce cardiovascular health risks by up to 30%."
];

// Testimonials Database
const TESTIMONIALS = [
  { text: "MediSphere saved my life. The SOS widget summoned support instantly.", author: "Marcus Vance" },
  { text: "The AI Assistant's water reminders cured my chronic afternoon fatigue.", author: "Sophia Lane" },
  { text: "Log in with biometric scanning gets me to my reports in 2 seconds flat.", author: "Dr. Ryan Patel" }
];

const Login = ({ onNavigate }) => {
  const { loginUser, t } = useApp();
  const [shake, setShake] = useState(false);
  const [isSubmitLoading, setIsSubmitLoading] = useState(false);
  const [showBiometrics, setShowBiometrics] = useState(false);
  const [biometricType, setBiometricType] = useState('fingerprint');
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [tipIndex, setTipIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [greeting, setGreeting] = useState('Welcome Back!');

  // Setup Hook Form
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' }
  });

  const watchedPassword = watch('password');
  const passwordStrength = checkPasswordStrength(watchedPassword);

  // Time-based Greeting
  useEffect(() => {
    const hours = new Date().getHours();
    if (hours < 12) setGreeting('Good Morning 👋');
    else if (hours < 17) setGreeting('Good Afternoon 👋');
    else setGreeting('Good Evening 👋');
  }, []);

  // Health Tips Carousel Loop
  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex(prev => (prev + 1) % HEALTH_TIPS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Testimonials Loop
  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonialIndex(prev => (prev + 1) % TESTIMONIALS.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  // Form Submit Handler
  const onSubmit = async (data) => {
    setIsSubmitLoading(true);
    setShake(false);
    
    try {
      const res = await loginUser(data.email, data.password);
      setIsSubmitLoading(false);
      
      if (res.success) {
        setLoginSuccess(true);
        setTimeout(() => {
          onNavigate('dashboard');
        }, 1500);
      } else {
        setShake(true);
        // Reset shake state after animation runs
        setTimeout(() => setShake(false), 600);
      }
    } catch (err) {
      setIsSubmitLoading(false);
      setShake(true);
      setTimeout(() => setShake(false), 600);
    }
  };

  const handleBiometricSuccess = async () => {
    setShowBiometrics(false);
    setLoginSuccess(true);
    // Simulate successful login of primary default user
    await loginUser('user@medisphere.com', 'Password123!');
    setTimeout(() => {
      onNavigate('dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen w-screen flex flex-col md:flex-row overflow-hidden relative bg-[#F8FAFC] dark:bg-darkBg transition-colors duration-300">
      
      {/* Background Gradient Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[45vw] h-[45vw] rounded-full bg-primary/10 dark:bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#4FD1C5]/10 dark:bg-[#4FD1C5]/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-[30%] right-[30%] w-[35vw] h-[35vw] rounded-full bg-[#7C3AED]/5 dark:bg-[#7C3AED]/3 blur-[120px] pointer-events-none" />

      {/* LEFT SIDE: Medical Branding & Info */}
      <div className="w-full md:w-1/2 flex flex-col justify-between p-8 lg:p-12 relative overflow-hidden bg-gradient-to-br from-primary/10 via-[#0F4C81]/5 to-transparent dark:from-[#0F4C81]/20 dark:via-slate-900/60 dark:to-slate-950 border-r border-slate-200/40 dark:border-slate-800/40">
        
        {/* Top Branding */}
        <div className="flex items-center gap-3 z-10">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#0F4C81] to-[#4FD1C5] flex items-center justify-center shadow-lg shadow-primary/20">
            <HeartPulse className="text-white animate-heartbeat" size={20} />
          </div>
          <div>
            <h1 className="text-lg lg:text-xl font-bold tracking-tight text-[#0F4C81] dark:text-[#4FD1C5]">MediSphere</h1>
            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest leading-none mt-0.5">Healthcare Designed Around You</p>
          </div>
        </div>

        {/* Center Graphic Section */}
        <div className="my-auto py-8 relative flex flex-col items-center">
          
          {/* Custom ECG Waveform Animation */}
          <div className="w-full max-w-md h-32 relative mb-6 flex items-center justify-center">
            <svg className="w-full h-full text-primary/20 dark:text-secondary/10" viewBox="0 0 400 150">
              {/* Static Background Grid */}
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <rect width="20" height="20" fill="none" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.3" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#grid)" />
              
              {/* Pulsing ECG Line */}
              <motion.path
                d="M 10,75 L 140,75 L 150,55 L 160,95 L 170,40 L 180,110 L 190,75 L 200,85 L 210,75 L 390,75"
                fill="none"
                stroke="url(#ecgGradient)"
                strokeWidth="3.5"
                strokeLinecap="round"
                initial={{ strokeDasharray: 800, strokeDashoffset: 800 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
              <defs>
                <linearGradient id="ecgGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0F4C81" />
                  <stop offset="50%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#4FD1C5" />
                </linearGradient>
              </defs>
            </svg>
            
            {/* Heart Pulsing Dot */}
            <motion.div
              animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="absolute left-[175px] top-[40px] w-4 h-4 bg-[#7C3AED] rounded-full blur-[3px]"
            />
          </div>

          {/* Floating Medical Icons */}
          <div className="absolute w-full h-full pointer-events-none">
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 5 }} className="absolute top-[10%] left-[10%] text-[#0F4C81] dark:text-[#4FD1C5]/70 opacity-60"><Heart size={24} /></motion.div>
            <motion.div animate={{ y: [0, 12, 0], x: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 6 }} className="absolute bottom-[20%] right-[10%] text-[#7C3AED] opacity-60"><Brain size={24} /></motion.div>
            <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 4 }} className="absolute top-[20%] right-[15%] text-[#4FD1C5] opacity-60"><Plus size={20} /></motion.div>
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 5.5 }} className="absolute bottom-[10%] left-[15%] text-[#0F4C81] dark:text-[#4FD1C5] opacity-50"><Calendar size={22} /></motion.div>
          </div>

          {/* Live Statistics */}
          <div className="grid grid-cols-3 gap-6 lg:gap-8 w-full max-w-md mt-6">
            <div className="text-center p-3.5 glass-panel rounded-2xl">
              <h4 className="text-2xl lg:text-3xl font-extrabold text-[#0F4C81] dark:text-[#4FD1C5]">
                <CountUp to={1200} suffix="+" />
              </h4>
              <p className="text-[10px] lg:text-xs font-bold text-slate-400 dark:text-slate-500 uppercase mt-1">Patients</p>
            </div>
            <div className="text-center p-3.5 glass-panel rounded-2xl">
              <h4 className="text-2xl lg:text-3xl font-extrabold text-[#7C3AED]">
                <CountUp to={98} suffix="%" />
              </h4>
              <p className="text-[10px] lg:text-xs font-bold text-slate-400 dark:text-slate-500 uppercase mt-1">Success Rate</p>
            </div>
            <div className="text-center p-3.5 glass-panel rounded-2xl">
              <h4 className="text-2xl lg:text-3xl font-extrabold text-[#0F4C81] dark:text-[#4FD1C5]">
                24/7
              </h4>
              <p className="text-[10px] lg:text-xs font-bold text-slate-400 dark:text-slate-500 uppercase mt-1">Support</p>
            </div>
          </div>
        </div>

        {/* Bottom Carousel: Testimonials & Health Tips */}
        <div className="w-full max-w-md mx-auto z-10">
          <div className="h-28 flex flex-col justify-center border-t border-slate-200/50 dark:border-slate-800/40 pt-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={testimonialIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
                className="text-center md:text-left"
              >
                <p className="text-xs lg:text-sm italic font-medium text-slate-500 dark:text-slate-400">
                  "{TESTIMONIALS[testimonialIndex].text}"
                </p>
                <h5 className="text-[11px] font-bold text-primary dark:text-secondary uppercase tracking-widest mt-2">
                  — {TESTIMONIALS[testimonialIndex].author}
                </h5>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-4 px-4 py-2 bg-gradient-to-r from-primary/10 via-teal-500/10 to-transparent dark:from-primary/20 dark:via-secondary/20 dark:to-transparent rounded-xl border border-white/20 dark:border-white/5 flex items-start gap-2.5">
            <Sparkles className="text-[#4FD1C5] shrink-0 mt-0.5" size={14} />
            <div className="overflow-hidden h-8 flex items-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={tipIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="text-[10px] lg:text-xs font-semibold text-[#0F4C81] dark:text-[#72f3e7] text-left"
                >
                  Health Tip: {HEALTH_TIPS[tipIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE: Floating Glass Login Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 lg:p-12 z-10 relative">
        <motion.div 
          animate={shake ? { x: [-10, 10, -10, 10, -5, 5, 0] } : {}}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <GlassCard className="p-8 lg:p-10 border border-white/30" animate={true} delay={0.1}>
            <div className="text-center mb-6">
              <span className="text-sm font-bold text-primary dark:text-[#4FD1C5] uppercase tracking-wider">{greeting}</span>
              <h2 className="text-2xl lg:text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight mt-1">Welcome Back!</h2>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-1">Please enter your credentials to access your dashboard</p>
            </div>

            {/* Error Message Box */}
            {shake && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-2xl flex items-center gap-2 text-xs font-semibold text-red-500"
              >
                <ShieldAlert size={16} />
                <span>{t('wrongCreds')}</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit(onSubmit)}>
              <Input
                {...register('email')}
                label="Email Address"
                type="email"
                error={errors.email}
                required
              />

              <div className="relative">
                <Input
                  {...register('password')}
                  label="Password"
                  type="password"
                  error={errors.password}
                  required
                />
                
                {/* Password strength visual overlay */}
                {watchedPassword && (
                  <div className="flex gap-1.5 mt-[-10px] mb-4 px-2">
                    {[1, 2, 3, 4].map(idx => (
                      <div 
                        key={idx}
                        className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                          idx <= passwordStrength
                            ? passwordStrength === 1 ? 'bg-red-400'
                              : passwordStrength === 2 ? 'bg-amber-400'
                              : passwordStrength === 3 ? 'bg-indigo-400'
                              : 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]'
                            : 'bg-slate-200 dark:bg-slate-800'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Extra actions panel */}
              <div className="flex items-center justify-between mb-6 text-xs font-bold text-slate-500 dark:text-slate-400">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input type="checkbox" className="rounded border-slate-300 dark:border-slate-800 text-primary focus:ring-primary/40 focus:ring-offset-0 w-4 h-4 bg-transparent cursor-pointer" />
                  <span>Remember Me</span>
                </label>
                <button type="button" className="hover:text-primary dark:hover:text-[#4FD1C5] transition-colors cursor-pointer">Forgot Password?</button>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                isLoading={isSubmitLoading}
                className="w-full font-bold shadow-lg"
              >
                Sign In
              </Button>
            </form>

            {/* Social logins */}
            <div className="relative my-6 text-center">
              <hr className="border-slate-200 dark:border-slate-800/80" />
              <span className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 px-3 bg-[#F8FAFC] dark:bg-slate-900/60 backdrop-blur-md text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Or continue with</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button 
                type="button" 
                onClick={() => {
                  setBiometricType('face');
                  setShowBiometrics(true);
                }}
                className="flex items-center justify-center gap-2 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all font-semibold text-xs text-slate-600 dark:text-slate-300 cursor-pointer shadow-sm"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                </svg>
                Google
              </button>
              <button 
                type="button"
                onClick={() => {
                  setBiometricType('fingerprint');
                  setShowBiometrics(true);
                }}
                className="flex items-center justify-center gap-2 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all font-semibold text-xs text-slate-600 dark:text-slate-300 cursor-pointer shadow-sm"
              >
                <Fingerprint size={16} className="text-[#7C3AED]" />
                Biometrics
              </button>
            </div>

            {/* Footer switcher */}
            <div className="mt-8 text-center text-xs font-bold text-slate-400 dark:text-slate-500">
              Don't have an account?{' '}
              <button 
                onClick={() => onNavigate('register')}
                className="text-primary dark:text-secondary hover:underline ml-1 font-extrabold cursor-pointer"
              >
                Create Account
              </button>
            </div>

            {/* Encryption Protection Badges */}
            <div className="mt-6 flex items-center justify-center gap-1.5 text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              <ShieldCheck size={12} className="text-[#4FD1C5]" />
              <span>Protected by End-to-End Encryption</span>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Biometrics Scan Launcher Modal */}
      <BiometricModal 
        isOpen={showBiometrics}
        onClose={() => setShowBiometrics(false)}
        onSuccess={handleBiometricSuccess}
        type={biometricType}
      />

      {/* Full screen login success transition */}
      <AnimatePresence>
        {loginSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-lg z-[99999] flex flex-col items-center justify-center text-center"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
              className="p-6 rounded-full bg-emerald-500/10 border border-emerald-500/30 shadow-[0_0_30px_rgba(16,185,129,0.3)] mb-4"
            >
              <CheckCircle2 size={64} className="text-emerald-500" />
            </motion.div>
            <motion.h3 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-2xl font-bold text-white mb-1"
            >
              Access Granted
            </motion.h3>
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xs text-slate-400 font-semibold"
            >
              Initializing secure dashboard tunnel...
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Login;
