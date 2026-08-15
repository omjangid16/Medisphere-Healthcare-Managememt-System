import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { User, ShieldAlert, HeartPulse, Heart, Upload, ArrowRight, ArrowLeft, Key, Lock, CheckCircle2 } from 'lucide-react';
import { personalInfoSchema, medicalInfoSchema, securitySchema, checkPasswordStrength } from '../utils/validation';
import { useApp } from '../context/AppContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import GlassCard from '../components/ui/GlassCard';

const Register = ({ onNavigate }) => {
  const { registerUser, t } = useApp();
  const [step, setStep] = useState(1);
  const [dragActive, setDragActive] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [otpDigits, setOtpDigits] = useState(['', '', '', '']);
  const [otpError, setOtpError] = useState('');
  const [otpLoading, setOtpLoading] = useState(false);
  const [regSuccess, setRegSuccess] = useState(false);

  // Form setup for each step
  const personalForm = useForm({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: { name: '', email: '', phone: '', dob: '', gender: '' }
  });

  const medicalForm = useForm({
    resolver: zodResolver(medicalInfoSchema),
    defaultValues: { bloodGroup: '', allergies: '', existingConditions: '', emergencyContact: '' }
  });

  const securityForm = useForm({
    resolver: zodResolver(securitySchema),
    defaultValues: { password: '', confirmPassword: '' }
  });

  const watchedPassword = securityForm.watch('password');
  const passwordStrength = checkPasswordStrength(watchedPassword);

  // Avatar Upload Handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setAvatarPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // Navigations
  const handlePersonalSubmit = () => setStep(2);
  const handleMedicalSubmit = () => setStep(3);

  const handleRegisterSubmit = async () => {
    // Validate OTP
    const enteredOtp = otpDigits.join('');
    if (enteredOtp.length < 4) {
      setOtpError('Please fill out all OTP fields');
      return;
    }
    if (enteredOtp !== '1234') { // Pre-set mock OTP
      setOtpError('Incorrect OTP. Use dummy OTP: 1234');
      return;
    }
    
    setOtpError('');
    setOtpLoading(true);

    // Merge all form values
    const allData = {
      ...personalForm.getValues(),
      ...medicalForm.getValues(),
      ...securityForm.getValues(),
      avatar: avatarPreview
    };

    try {
      const success = await registerUser(allData);
      setOtpLoading(false);
      if (success) {
        setRegSuccess(true);
        setTimeout(() => {
          onNavigate('dashboard');
        }, 1500);
      } else {
        setOtpError('Registration failed. Check if email is already in use.');
      }
    } catch (err) {
      setOtpLoading(false);
      setOtpError('Error connecting to registration API.');
    }
  };

  const handleOtpChange = (index, value) => {
    if (isNaN(value)) return;
    const nextDigits = [...otpDigits];
    nextDigits[index] = value;
    setOtpDigits(nextDigits);

    // Move to next input automatically
    if (value !== '' && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && otpDigits[index] === '' && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  return (
    <div className="min-h-screen w-screen flex flex-col justify-center items-center p-4 relative bg-[#F8FAFC] dark:bg-darkBg transition-colors duration-300 overflow-y-auto">
      
      {/* Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[45vw] h-[45vw] rounded-full bg-[#0F4C81]/10 dark:bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#4FD1C5]/10 dark:bg-[#4FD1C5]/5 blur-[120px] pointer-events-none" />

      {/* Main Container Card */}
      <div className="w-full max-w-lg z-10 py-6">
        
        {/* Logo header */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#0F4C81] to-[#4FD1C5] flex items-center justify-center shadow-lg shadow-primary/20">
            <HeartPulse className="text-white animate-heartbeat" size={20} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#0F4C81] dark:text-[#4FD1C5]">MediSphere</h1>
            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest leading-none mt-0.5">Healthcare Designed Around You</p>
          </div>
        </div>

        <GlassCard className="p-8 border border-white/30 relative">
          
          {/* Stepper Header */}
          <div className="relative flex items-center justify-between mb-8 px-4">
            <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-[3px] bg-slate-200 dark:bg-slate-800 pointer-events-none z-0">
              <motion.div 
                className="h-full bg-gradient-to-r from-primary to-secondary"
                animate={{ width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' }}
                transition={{ duration: 0.3 }}
              />
            </div>
            {[1, 2, 3].map(num => (
              <div key={num} className="relative z-10 flex flex-col items-center">
                <button
                  type="button"
                  disabled={num > step}
                  onClick={() => setStep(num)}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center border font-bold text-sm cursor-pointer transition-all duration-300 ${
                    step >= num 
                      ? 'bg-[#0F4C81] dark:bg-secondary text-white dark:text-[#083154] border-primary dark:border-secondary shadow-md' 
                      : 'bg-white dark:bg-slate-900 text-slate-400 dark:text-slate-600 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {num}
                </button>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mt-2">
                  {num === 1 ? 'Personal' : num === 2 ? 'Medical' : 'Security'}
                </span>
              </div>
            ))}
          </div>

          {/* Steps Animations Container */}
          <AnimatePresence mode="wait">
            
            {/* STEP 1: Personal Info */}
            {step === 1 && (
              <motion.form
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                onSubmit={personalForm.handleSubmit(handlePersonalSubmit)}
              >
                <div className="text-center mb-6">
                  <h2 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">Personal Information</h2>
                  <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-0.5">Let's set up your profile details first</p>
                </div>

                {/* Profile image drag & drop upload */}
                <div className="flex flex-col items-center mb-5">
                  <div 
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onDrop={handleDrop}
                    className={`relative w-28 h-28 rounded-full border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-colors duration-300 overflow-hidden ${
                      dragActive 
                        ? 'border-primary dark:border-secondary bg-primary/5' 
                        : avatarPreview ? 'border-solid border-slate-200 dark:border-slate-800' : 'border-slate-300 dark:border-slate-700 hover:border-primary dark:hover:border-secondary'
                    }`}
                  >
                    {avatarPreview ? (
                      <img src={avatarPreview} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                      <>
                        <Upload size={22} className="text-slate-400 dark:text-slate-500" />
                        <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 mt-1 uppercase tracking-wider text-center px-2">Drag image</span>
                      </>
                    )}
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleFileChange}
                      className="absolute inset-0 opacity-0 cursor-pointer" 
                    />
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 mt-1.5 uppercase tracking-widest">Profile Photo (Optional)</span>
                </div>

                <Input
                  {...personalForm.register('name')}
                  label="Full Name"
                  error={personalForm.formState.errors.name}
                  required
                />
                <Input
                  {...personalForm.register('email')}
                  label="Email Address"
                  type="email"
                  error={personalForm.formState.errors.email}
                  required
                />

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    {...personalForm.register('phone')}
                    label="Phone Number"
                    type="tel"
                    error={personalForm.formState.errors.phone}
                    required
                  />
                  <Input
                    {...personalForm.register('dob')}
                    label="Date of Birth"
                    type="date"
                    error={personalForm.formState.errors.dob}
                    required
                  />
                </div>

                {/* Gender Dropdown style */}
                <div className="relative text-left mb-6">
                  <label className="text-xs font-semibold text-slate-400 dark:text-slate-500 mb-1 block pl-2">Gender *</label>
                  <select 
                    {...personalForm.register('gender')}
                    className="glass-input w-full px-4 py-3 rounded-2xl text-sm font-medium border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 appearance-none bg-transparent cursor-pointer"
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                  {personalForm.formState.errors.gender && (
                    <span className="flex items-center gap-1 mt-1 text-xs font-semibold text-red-500 pl-2">
                      <ShieldAlert size={12} />
                      {personalForm.formState.errors.gender.message}
                    </span>
                  )}
                </div>

                <div className="flex gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => onNavigate('login')}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    className="flex-1"
                    icon={ArrowRight}
                  >
                    Continue
                  </Button>
                </div>
              </motion.form>
            )}

            {/* STEP 2: Medical Info */}
            {step === 2 && (
              <motion.form
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                onSubmit={medicalForm.handleSubmit(handleMedicalSubmit)}
              >
                <div className="text-center mb-6">
                  <h2 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">Medical Information</h2>
                  <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-0.5">Please share medical credentials for emergency aids</p>
                </div>

                {/* Blood Group Radio Selection grid */}
                <div className="mb-5 text-left">
                  <label className="text-xs font-semibold text-slate-400 dark:text-slate-500 mb-2 block pl-2">Blood Group *</label>
                  <div className="grid grid-cols-4 gap-2">
                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                      <label 
                        key={bg}
                        className={`py-2 border text-center rounded-xl cursor-pointer font-bold text-xs transition-all ${
                          medicalForm.watch('bloodGroup') === bg
                            ? 'bg-[#0F4C81] dark:bg-secondary text-white dark:text-[#083154] border-primary dark:border-secondary shadow-md'
                            : 'bg-transparent border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                        }`}
                      >
                        <input 
                          type="radio"
                          value={bg}
                          {...medicalForm.register('bloodGroup')}
                          className="sr-only"
                        />
                        {bg}
                      </label>
                    ))}
                  </div>
                  {medicalForm.formState.errors.bloodGroup && (
                    <span className="flex items-center gap-1 mt-1.5 text-xs font-semibold text-red-500 pl-2">
                      <ShieldAlert size={12} />
                      {medicalForm.formState.errors.bloodGroup.message}
                    </span>
                  )}
                </div>

                <Input
                  {...medicalForm.register('allergies')}
                  label="Allergies (e.g. Peanuts, Penicillin)"
                  placeholder="Leave empty if none"
                  error={medicalForm.formState.errors.allergies}
                />
                
                <Input
                  {...medicalForm.register('existingConditions')}
                  label="Existing Medical Conditions (e.g. Asthma)"
                  placeholder="Leave empty if none"
                  error={medicalForm.formState.errors.existingConditions}
                />

                <Input
                  {...medicalForm.register('emergencyContact')}
                  label="Emergency Contact Info (Name & Phone)"
                  placeholder="e.g. Sarah Carter (+1 555-382-9103)"
                  error={medicalForm.formState.errors.emergencyContact}
                  required
                />

                <div className="flex gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(1)}
                    className="flex-1"
                    icon={ArrowLeft}
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    className="flex-1"
                    icon={ArrowRight}
                  >
                    Continue
                  </Button>
                </div>
              </motion.form>
            )}

            {/* STEP 3: Security & OTP Verification */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center mb-6">
                  <h2 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">Security Credentials</h2>
                  <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-0.5">Define your passcode and complete SMS verification</p>
                </div>

                {/* Password Fields */}
                <div className="space-y-4 mb-6">
                  <div className="relative">
                    <Input
                      {...securityForm.register('password')}
                      label="Password"
                      type="password"
                      error={securityForm.formState.errors.password}
                      required
                    />
                    {watchedPassword && (
                      <div className="flex gap-1.5 mt-[-10px] mb-3 px-2">
                        {[1, 2, 3, 4].map(idx => (
                          <div 
                            key={idx}
                            className={`h-1 rounded-full flex-1 transition-all duration-300 ${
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

                  <Input
                    {...securityForm.register('confirmPassword')}
                    label="Confirm Password"
                    type="password"
                    error={securityForm.formState.errors.confirmPassword}
                    required
                  />
                </div>

                {/* OTP Section */}
                <div className="p-5 border border-slate-100 dark:border-slate-800/80 rounded-2xl bg-white/30 dark:bg-slate-950/20 mb-6 text-center">
                  <div className="flex items-center justify-center gap-2 text-primary dark:text-[#4FD1C5] mb-2">
                    <Lock size={16} />
                    <span className="text-xs font-bold uppercase tracking-wider">SMS OTP Verification</span>
                  </div>
                  <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 mb-4">We sent a verification code. Enter <strong className="text-slate-600 dark:text-slate-300 font-extrabold">1234</strong> to verify.</p>
                  
                  {/* OTP inputs */}
                  <div className="flex justify-center gap-3 mb-4">
                    {otpDigits.map((digit, idx) => (
                      <input
                        key={idx}
                        id={`otp-${idx}`}
                        type="text"
                        maxLength="1"
                        value={digit}
                        onChange={(e) => handleOtpChange(idx, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                        className="w-12 h-12 rounded-xl text-center font-bold text-lg border border-slate-200 dark:border-slate-800 focus:border-primary dark:focus:border-secondary bg-white/40 dark:bg-slate-950/40 outline-none transition-all"
                      />
                    ))}
                  </div>

                  {otpError && (
                    <span className="flex items-center justify-center gap-1 text-xs font-semibold text-red-500 mb-2">
                      <ShieldAlert size={12} />
                      {otpError}
                    </span>
                  )}
                </div>

                <div className="flex gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(2)}
                    className="flex-1"
                    icon={ArrowLeft}
                  >
                    Back
                  </Button>
                  <Button
                    type="button"
                    onClick={securityForm.handleSubmit(() => handleRegisterSubmit())}
                    variant="primary"
                    isLoading={otpLoading}
                    className="flex-1"
                  >
                    Complete
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Already have an account */}
          <div className="mt-6 text-center text-xs font-semibold text-slate-400 dark:text-slate-500 border-t border-slate-200/50 dark:border-slate-800/40 pt-4">
            Already registered?{' '}
            <button 
              onClick={() => onNavigate('login')}
              className="text-[#0F4C81] dark:text-[#4FD1C5] hover:underline font-extrabold cursor-pointer"
            >
              Sign In
            </button>
          </div>

        </GlassCard>
      </div>

      {/* Success Animation overlay */}
      <AnimatePresence>
        {regSuccess && (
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
              Profile Created Successfully
            </motion.h3>
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xs text-slate-400 font-semibold"
            >
              Welcome to the future of healthcare...
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Register;
