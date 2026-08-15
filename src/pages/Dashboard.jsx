import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Quote, ShieldAlert, Sparkles, Calendar, Clock, CheckCircle2, 
  FileText, Download, UserPlus, PhoneCall, AlertOctagon, Heart, Play 
} from 'lucide-react';
import { getRandomQuote } from '../utils/quotes';
import { useApp } from '../context/AppContext';
import InteractiveCharts from '../components/dashboard/InteractiveCharts';
import HealthMetrics from '../components/dashboard/HealthMetrics';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';

const Dashboard = () => {
  const { user, addNotification, speakText, t } = useApp();
  const [quote, setQuote] = useState({ text: '', author: '' });
  const [sosActive, setSosActive] = useState(false);
  const [sosCountdown, setSosCountdown] = useState(5);
  const [meds, setMeds] = useState([
    { id: 1, name: 'Amoxicillin 500mg', time: '12:00 PM', taken: false },
    { id: 2, name: 'Lisinopril 10mg', time: '08:00 PM', taken: false },
    { id: 3, name: 'Vitamin D3 1000IU', time: '09:00 AM', taken: true }
  ]);
  const [appts, setAppts] = useState([
    { id: 1, docName: 'Dr. Sarah Patel', specialty: 'Cardiologist', time: '3:00 PM', date: 'Today' },
    { id: 2, docName: 'Dr. James Wilson', specialty: 'General Physician', time: '10:30 AM', date: 'Jul 18' }
  ]);
  const [profileProgress, setProfileProgress] = useState(85); // %
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingDoc, setBookingDoc] = useState('');
  const [bookingTime, setBookingTime] = useState('');

  // Quotes fetch
  useEffect(() => {
    setQuote(getRandomQuote());
  }, []);

  // SOS Countdown Loop
  useEffect(() => {
    let timer = null;
    if (sosActive && sosCountdown > 0) {
      timer = setInterval(() => {
        setSosCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            speakText("SOS Alert Transmitted to emergency responders.");
            addNotification('appointment', 'ALERT: Emergency medical dispatch team has been notified of your GPS location.');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [sosActive, sosCountdown]);

  const triggerSOS = () => {
    setSosActive(true);
    setSosCountdown(5);
    speakText("Warning. SOS Emergency trigger initialized. Five seconds to broadcast.");
  };

  const cancelSOS = () => {
    setSosActive(false);
    speakText("SOS Dispatch Cancelled.");
  };

  const handleMedCheck = (id) => {
    setMeds(prev => prev.map(m => {
      if (m.id === id) {
        const nextTaken = !m.taken;
        if (nextTaken) {
          addNotification('medicine', `You marked ${m.name} as taken! Keep up the consistency.`);
          speakText(`Medicine ${m.name} taken`);
        }
        return { ...m, taken: nextTaken };
      }
      return m;
    }));
  };

  const handleBookAppt = (e) => {
    e.preventDefault();
    if (!bookingDoc || !bookingTime) return;
    
    const newAppt = {
      id: Date.now(),
      docName: bookingDoc,
      specialty: 'Clinical Consultant',
      time: bookingTime,
      date: 'Tomorrow'
    };

    setAppts(prev => [...prev, newAppt]);
    addNotification('appointment', `Appointment scheduled successfully with ${bookingDoc} at ${bookingTime}`);
    speakText(`Appointment booked with ${bookingDoc}`);
    setShowBookingModal(false);
    setBookingDoc('');
    setBookingTime('');
  };

  const handleDownload = (reportName) => {
    addNotification('report', `Downloading report: ${reportName}.pdf`);
    speakText(`Downloading ${reportName}`);
    alert(`Mock File Download: ${reportName}.pdf has been saved to your downloads.`);
  };

  return (
    <div className="relative text-left min-h-screen">
      
      {/* Upper Dashboard Header Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        
        {/* Welcome Section */}
        <GlassCard hoverLift={true} className="lg:col-span-2 p-6 flex flex-col justify-between border border-white/20 relative overflow-hidden" animate={true} delay={0.05}>
          <div className="absolute top-0 right-0 w-44 h-44 bg-gradient-to-br from-primary/10 to-[#4FD1C5]/10 rounded-full blur-2xl pointer-events-none" />
          <div className="text-left">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#7C3AED] bg-purple-500/10 px-2 py-0.5 rounded-lg">Welcome back</span>
            <h2 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight mt-1">Hello, {user?.name || "User"} 👋</h2>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-1">Everything looks stable. You have completed 2 tasks today.</p>
          </div>
          
          {/* Health Quote Generator */}
          <div className="mt-5 pt-4 border-t border-slate-200/50 dark:border-slate-800/40 flex items-start gap-2.5">
            <Quote className="text-primary dark:text-[#4FD1C5] shrink-0 opacity-55" size={16} />
            <div className="text-left leading-tight">
              <p className="text-xs font-semibold italic text-slate-500 dark:text-slate-400">"{quote.text}"</p>
              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 block mt-1">— {quote.author}</span>
            </div>
          </div>
        </GlassCard>

        {/* Gamified Profile Completion Widget */}
        <GlassCard hoverLift={true} className="p-6 border border-white/20 flex flex-col justify-between" animate={true} delay={0.1}>
          <div className="text-left">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Health Profile Completion</h3>
            <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 mt-0.5">Complete tasks to increase score</p>
          </div>

          <div className="flex items-center gap-4 my-3">
            {/* Radial Completion Loader */}
            <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" className="text-slate-100 dark:text-slate-800" fill="transparent" />
                <circle cx="32" cy="32" r="28" stroke="#4FD1C5" strokeWidth="4" strokeDasharray={2*Math.PI*28} strokeDashoffset={2*Math.PI*28*(1-profileProgress/100)} fill="transparent" />
              </svg>
              <span className="absolute text-xs font-extrabold text-slate-800 dark:text-slate-200">{profileProgress}%</span>
            </div>
            <div className="text-left leading-snug">
              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Active Challenge</span>
              <p className="text-xs font-bold text-[#0F4C81] dark:text-[#4FD1C5] mt-0.5">Upload vaccination card (+15%)</p>
            </div>
          </div>

          <button
            onClick={() => setProfileProgress(100)}
            disabled={profileProgress === 100}
            className="w-full py-2.5 rounded-xl border border-dashed border-[#0F4C81]/30 dark:border-secondary/30 hover:border-primary text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-[#4FD1C5] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {profileProgress === 100 ? 'Challenge Completed ✓' : 'Complete Challenge'}
          </button>
        </GlassCard>

      </div>

      {/* Main Health Metrics component */}
      <HealthMetrics />

      {/* Interactive Graph Curve section */}
      <InteractiveCharts />

      {/* Core Widgets Panels: Appointments, Meds, Doctors, Reports */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        
        {/* Upcoming Medications Widget */}
        <GlassCard hoverLift={true} className="p-5 border border-white/20 text-left" animate={true} delay={0.4}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">{t('upcomingMedicines')}</h4>
              <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Medication Adherence</p>
            </div>
            <span className="text-[9px] font-bold bg-[#7C3AED]/10 text-[#7C3AED] px-2 py-0.5 rounded-lg">2 Remaining</span>
          </div>

          {/* Medicines Checklist */}
          <div className="space-y-2">
            {meds.map((med) => (
              <label 
                key={med.id}
                className={`flex items-center justify-between p-3.5 rounded-2xl border cursor-pointer transition-all ${
                  med.taken 
                    ? 'border-slate-100 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/10 opacity-60' 
                    : 'border-white/20 bg-white/40 dark:bg-slate-950/20 hover:bg-white/60 dark:hover:bg-slate-950/40'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={med.taken}
                    onChange={() => handleMedCheck(med.id)}
                    className="rounded border-slate-300 dark:border-slate-800 text-[#0F4C81] focus:ring-[#0F4C81]/30 w-4 h-4 bg-transparent cursor-pointer"
                  />
                  <div>
                    <p className={`text-xs font-bold ${med.taken ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-200'}`}>
                      {med.name}
                    </p>
                    <span className="text-[9px] text-slate-400 font-semibold block mt-0.5">{med.time}</span>
                  </div>
                </div>
                {med.taken && (
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                )}
              </label>
            ))}
          </div>
        </GlassCard>

        {/* Appointments List Widget */}
        <GlassCard hoverLift={true} className="p-5 border border-white/20 text-left" animate={true} delay={0.45}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">{t('todayAppointments')}</h4>
              <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider font-sans">Active Schedule</p>
            </div>
            <button
              onClick={() => setShowBookingModal(true)}
              className="text-[10px] font-bold bg-[#0F4C81] text-white px-2.5 py-1 rounded-xl shadow hover:bg-[#135c98] transition-colors cursor-pointer"
            >
              + Book Visit
            </button>
          </div>

          {/* Appointments checklist cards */}
          <div className="space-y-3">
            {appts.map((appt) => (
              <div 
                key={appt.id}
                className="p-3.5 rounded-2xl border border-white/20 bg-white/40 dark:bg-slate-950/20 flex justify-between items-center"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary dark:bg-secondary/10 dark:text-secondary flex items-center justify-center shrink-0">
                    <Calendar size={16} />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-700 dark:text-slate-200">{appt.docName}</h5>
                    <span className="text-[9px] text-slate-400 font-semibold block mt-0.5">{appt.specialty}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-primary dark:text-[#4FD1C5] block">{appt.time}</span>
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-0.5 block">{appt.date}</span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

      </div>

      {/* Doctor Cards & Medical Lab Reports downloads */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Interactive Doctor Cards */}
        <GlassCard hoverLift={true} className="lg:col-span-2 p-5 border border-white/20 text-left" animate={true} delay={0.5}>
          <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-4">Consult Clinic Specialist</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: 'Dr. Sarah Patel', spec: 'Cardiologist', rating: '4.9', active: true },
              { name: 'Dr. James Wilson', spec: 'General Physician', rating: '4.8', active: false }
            ].map((doc, idx) => (
              <div 
                key={idx}
                className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800/80 bg-white/20 dark:bg-slate-950/10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-10 h-10 rounded-xl bg-slate-200 text-slate-500 font-bold text-xs flex items-center justify-center uppercase">
                      {doc.name.split(' ').map(n=>n[0]).join('')}
                    </div>
                    {doc.active && (
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    )}
                  </div>
                  <h5 className="text-xs font-bold text-slate-700 dark:text-slate-200">{doc.name}</h5>
                  <span className="text-[9px] text-slate-400 font-semibold block mt-0.5">{doc.spec}</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-200/50 dark:border-slate-800/40 mt-4 pt-3 text-[10px] font-bold">
                  <span className="text-[#7C3AED]">Rating: {doc.rating} ★</span>
                  <button 
                    onClick={() => {
                      setBookingDoc(doc.name);
                      setShowBookingModal(true);
                    }}
                    className="text-[#0F4C81] dark:text-[#4FD1C5] hover:underline cursor-pointer"
                  >
                    Schedule Consultation
                  </button>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Medical Reports Download Panel */}
        <GlassCard hoverLift={true} className="p-5 border border-white/20 text-left" animate={true} delay={0.55}>
          <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-4">{t('reports')}</h4>
          <div className="space-y-2.5">
            {[
              { name: 'Blood Biochemistry Panel', date: 'Jul 10, 2026' },
              { name: 'Cardio Electrocardiogram (ECG)', date: 'Jun 28, 2026' }
            ].map((rep, idx) => (
              <div 
                key={idx}
                className="p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800/80 bg-white/20 dark:bg-slate-950/10 flex items-center justify-between"
              >
                <div className="flex items-center gap-2.5">
                  <FileText className="text-slate-400 shrink-0" size={16} />
                  <div className="text-left leading-tight">
                    <p className="text-xs font-bold text-slate-600 dark:text-slate-300 leading-snug">{rep.name}</p>
                    <span className="text-[9px] text-slate-400 font-semibold block mt-0.5">{rep.date}</span>
                  </div>
                </div>
                <button
                  onClick={() => handleDownload(rep.name)}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-[#0F4C81] dark:hover:text-[#4FD1C5] transition-colors cursor-pointer"
                >
                  <Download size={14} />
                </button>
              </div>
            ))}
          </div>
        </GlassCard>

      </div>

      {/* Floating EMERGENCY SOS button */}
      <button
        id="sos-trigger"
        onClick={triggerSOS}
        className="fixed bottom-6 left-6 z-[999] px-5 py-3.5 rounded-full bg-red-600 text-white font-extrabold text-xs flex items-center gap-2 shadow-2xl hover:bg-red-700 active:bg-red-800 cursor-pointer border border-red-500 sos-glow transition-transform hover:scale-105"
      >
        <PhoneCall size={16} className="animate-bounce" />
        <span>{t('sosButton')}</span>
      </button>

      {/* SOS Alert Modal */}
      <AnimatePresence>
        {sosActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-red-950/90 backdrop-blur-xl z-[99999] flex flex-col items-center justify-center text-center p-6"
          >
            {/* Pulsing Concentric Circles */}
            <div className="relative w-36 h-36 flex items-center justify-center mb-6">
              <motion.div
                animate={{ scale: [1, 2.5, 1], opacity: [0.4, 0, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-red-500 rounded-full blur-[8px]"
              />
              <motion.div
                animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-4 bg-red-500 rounded-full blur-[4px]"
              />
              <div className="absolute inset-8 rounded-full bg-red-600 flex items-center justify-center shadow-2xl border border-red-400">
                <AlertOctagon size={48} className="text-white animate-pulse" />
              </div>
            </div>

            <motion.h3 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-3xl font-black text-white uppercase tracking-wider"
            >
              Emergency SOS Active
            </motion.h3>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="my-6 max-w-sm"
            >
              <div className="text-8xl font-black text-white leading-none tracking-tighter my-2 animate-bounce">
                {sosCountdown}
              </div>
              <p className="text-xs text-red-200 font-bold uppercase tracking-wider mt-2">
                {sosCountdown > 0 ? 'Broadcasting location to emergency channels...' : 'SOS TRANSMITTED SUCCESSFULLY'}
              </p>
            </motion.div>

            {/* Cancel Button */}
            {sosCountdown > 0 && (
              <Button
                variant="outline"
                onClick={cancelSOS}
                className="border-red-400 text-white hover:bg-white/10 px-8 py-3 rounded-full font-bold uppercase text-xs tracking-widest mt-4"
              >
                Cancel Transmission
              </Button>
            )}

            {sosCountdown === 0 && (
              <div className="space-y-4 max-w-xs w-full mt-4">
                <a href="tel:911" className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-white text-red-700 font-bold text-sm shadow hover:bg-slate-100 transition-colors">
                  <PhoneCall size={16} />
                  Call Ambulance (911)
                </a>
                <Button
                  variant="outline"
                  onClick={() => setSosActive(false)}
                  className="w-full border-white/20 text-white hover:bg-white/5 font-bold uppercase text-xs"
                >
                  Dismiss Alert
                </Button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Book Appointment Modal Dialog */}
      <AnimatePresence>
        {showBookingModal && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowBookingModal(false)}
              className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              className="w-full max-w-sm glass-panel-heavy rounded-3xl p-6 relative z-10 border border-white/20 shadow-2xl"
            >
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-4">Book New Appointment</h3>
              
              <form onSubmit={handleBookAppt} className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Clinic Specialist</label>
                  <select 
                    value={bookingDoc}
                    onChange={(e)=>setBookingDoc(e.target.value)}
                    required
                    className="glass-input w-full px-4 py-2.5 rounded-2xl text-xs font-semibold text-slate-700 dark:text-slate-300 bg-transparent cursor-pointer border-slate-200 dark:border-slate-800"
                  >
                    <option value="">Select Doctor</option>
                    <option value="Dr. Sarah Patel">Dr. Sarah Patel (Cardiology)</option>
                    <option value="Dr. James Wilson">Dr. James Wilson (General Practice)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Select Time slot</label>
                  <input 
                    type="time" 
                    value={bookingTime}
                    onChange={(e)=>setBookingTime(e.target.value)}
                    required
                    className="glass-input w-full px-4 py-2.5 rounded-2xl text-xs font-semibold text-slate-700 dark:text-slate-350 bg-transparent border-slate-200 dark:border-slate-800 outline-none"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <Button variant="outline" className="flex-1 text-xs" onClick={()=>setShowBookingModal(false)}>Cancel</Button>
                  <Button variant="primary" type="submit" className="flex-1 text-xs">Confirm Booking</Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Dashboard;
