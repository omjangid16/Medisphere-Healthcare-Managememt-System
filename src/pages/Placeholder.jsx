import React from 'react';
import { useLocation } from 'react-router-dom';
import { Sparkles, Construction, Pill, Shield, CreditCard, MessageSquare } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';

const Placeholder = () => {
  const location = useLocation();
  const path = location.pathname.substring(1); // e.g. "prescriptions"

  const getConfig = () => {
    switch (path) {
      case 'prescriptions':
        return {
          title: 'Prescriptions Hub',
          desc: 'Access your digitized medical prescriptions, search dosage guidelines, and order refills directly to your home address.',
          icon: Pill,
          color: 'text-emerald-500 bg-emerald-500/10'
        };
      case 'insurance':
        return {
          title: 'Health Insurance Policies',
          desc: 'Verify active healthcare policies, manage deductibles, submit medical claims, and track coverage statuses.',
          icon: Shield,
          color: 'text-blue-500 bg-blue-500/10'
        };
      case 'payments':
        return {
          title: 'Billing & Payments Portal',
          desc: 'Securely pay hospital bills, manage bank cards, download transaction invoices, and split consultation costs.',
          icon: CreditCard,
          color: 'text-amber-500 bg-amber-500/10'
        };
      case 'messages':
        return {
          title: 'Doctor Messenger Chat',
          desc: 'Consult your clinic specialists through secure, encrypted real-time chat. Attach reports and review checkup notes.',
          icon: MessageSquare,
          color: 'text-purple-500 bg-purple-500/10'
        };
      default:
        return {
          title: 'Premium Healthcare Feature',
          desc: 'This module is currently being optimized for clinical compliance. Thank you for your patience.',
          icon: Construction,
          color: 'text-primary bg-primary/10'
        };
    }
  };

  const config = getConfig();
  const Icon = config.icon;

  return (
    <div className="relative text-left min-h-screen flex flex-col justify-center items-center p-6">
      
      {/* Background decoration elements */}
      <div className="absolute top-[20%] left-[20%] w-[35vw] h-[35vw] rounded-full bg-[#0F4C81]/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[20%] w-[35vw] h-[35vw] rounded-full bg-[#4FD1C5]/5 blur-[100px] pointer-events-none" />

      <GlassCard className="p-10 max-w-lg w-full text-center border border-white/20 relative overflow-hidden" animate={true}>
        {/* Sparkles effect */}
        <div className="absolute top-4 right-4 text-[#7C3AED] animate-pulse">
          <Sparkles size={16} />
        </div>

        {/* Feature Icon */}
        <div className={`w-16 h-16 rounded-3xl ${config.color} flex items-center justify-center mx-auto mb-6 shadow-sm`}>
          <Icon size={28} />
        </div>

        <h2 className="text-xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight mb-2">
          {config.title}
        </h2>
        
        <span className="text-[10px] font-black uppercase tracking-widest text-[#7C3AED] bg-purple-500/10 px-3 py-1 rounded-full inline-block mb-4">
          Under Development
        </span>

        <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold leading-relaxed max-w-sm mx-auto">
          {config.desc}
        </p>

        <div className="border-t border-slate-200/50 dark:border-slate-800/40 mt-8 pt-6">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
            Coming Soon to MediSphere Premium
          </p>
        </div>
      </GlassCard>
    </div>
  );
};

export default Placeholder;
