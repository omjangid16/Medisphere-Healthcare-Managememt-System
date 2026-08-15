import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserCheck, Star, Search, Plus, Calendar, Clock, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';

const Doctors = () => {
  const { user, addNotification, speakText } = useApp();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Booking modal state
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [bookingTime, setBookingTime] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const API_URL = 'http://localhost:8000/api';

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/doctors.php`);
      const data = await response.json();
      if (data.success) {
        setDoctors(data.doctors);
      }
    } catch (error) {
      console.error("Error fetching doctors:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleBookSubmit = async (e) => {
    e.preventDefault();
    if (!selectedDoctor || !bookingTime || !bookingDate || !user?.email) return;

    setIsSubmitting(true);
    try {
      const response = await fetch(`${API_URL}/appointments.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: user.email,
          docName: selectedDoctor.name,
          specialty: selectedDoctor.specialty,
          time: bookingTime,
          date: bookingDate
        })
      });
      const data = await response.json();
      if (data.success) {
        addNotification('appointment', `Successfully scheduled visit with ${selectedDoctor.name} on ${bookingDate} at ${bookingTime}`);
        speakText(`Appointment booked with ${selectedDoctor.name}`);
        setShowBookingModal(false);
        setBookingTime('');
        setBookingDate('');
      } else {
        alert(data.message || "Failed to book appointment");
      }
    } catch (error) {
      console.error("Error booking appointment:", error);
      alert("Error connecting to booking API.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredDoctors = doctors.filter(d => 
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="relative text-left min-h-screen">
      <div className="mb-6">
        <h2 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">Clinic Specialists</h2>
        <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-0.5">Find available doctors and book online consultations</p>
      </div>

      {/* Search Bar */}
      <GlassCard className="p-4 border border-white/20 mb-6" animate={true} delay={0.05}>
        <div className="relative max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            placeholder="Search doctors by name or department..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl bg-white/50 dark:bg-slate-950/20 border border-slate-200 dark:border-slate-800 outline-none text-slate-700 dark:text-slate-200 focus:border-primary dark:focus:border-secondary transition-all"
          />
        </div>
      </GlassCard>

      {/* Doctors Grid */}
      {loading ? (
        <div className="flex justify-center items-center py-16">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filteredDoctors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doc, idx) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.05 }}
            >
              <GlassCard hoverLift={true} className="p-5 border border-white/20 flex flex-col justify-between h-48 relative group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-full blur-xl pointer-events-none" />
                
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#0F4C81] to-[#4FD1C5]/80 text-white font-bold text-sm flex items-center justify-center shadow-md uppercase">
                      {doc.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex items-center gap-1 bg-purple-500/10 px-2 py-0.5 rounded text-[10px] font-bold text-purple-500">
                      <Star size={10} className="fill-purple-500" />
                      <span>{doc.rating}</span>
                    </div>
                  </div>

                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">{doc.name}</h4>
                  <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">{doc.specialty}</span>
                </div>

                <div className="flex items-center justify-between border-t border-slate-200/50 dark:border-slate-800/40 mt-4 pt-3">
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${doc.status === 'Available' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                    <span className="text-[10px] text-slate-400 font-semibold">{doc.status}</span>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedDoctor(doc);
                      setShowBookingModal(true);
                    }}
                    disabled={doc.status !== 'Available'}
                    className="px-3.5 py-1.5 rounded-lg bg-primary hover:bg-primary/90 text-white text-[10px] font-bold shadow-sm transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Book Appointment
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      ) : (
        <GlassCard className="p-12 text-center border border-dashed border-slate-200 dark:border-slate-800 bg-white/10">
          <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold">No doctors found matching the search filters.</p>
        </GlassCard>
      )}

      {/* Booking Modal */}
      <AnimatePresence>
        {showBookingModal && selectedDoctor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-[99999] flex items-center justify-center p-4 text-left"
          >
            <motion.div
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
              className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800"
            >
              <div className="flex justify-between items-center pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <Calendar className="text-primary dark:text-[#4FD1C5]" size={18} />
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Schedule Consultation</h3>
                </div>
                <button
                  onClick={() => setShowBookingModal(false)}
                  className="p-1 rounded-lg hover:bg-slate-100/60 text-slate-400 hover:text-slate-600"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mb-4">
                <p className="text-xs font-semibold text-slate-400">Doctor</p>
                <h4 className="text-sm font-bold text-slate-700 dark:text-slate-200 mt-0.5">{selectedDoctor.name}</h4>
                <p className="text-[10px] text-slate-400 font-medium mt-0.5">{selectedDoctor.specialty}</p>
              </div>

              <form onSubmit={handleBookSubmit} className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Appointment Date</label>
                  <input
                    type="date"
                    required
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 outline-none text-slate-700 dark:text-slate-200 focus:border-primary"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Appointment Time</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 10:30 AM, 02:00 PM"
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 outline-none text-slate-700 dark:text-slate-200 focus:border-primary"
                  />
                </div>

                <div className="flex gap-3 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setShowBookingModal(false)}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-500 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting || !bookingDate || !bookingTime}
                    className="px-5 py-2.5 rounded-xl bg-primary text-white text-xs font-bold shadow hover:bg-primary/95 transition-colors disabled:opacity-50"
                  >
                    {isSubmitting ? 'Booking...' : 'Confirm Booking'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Doctors;
