import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Droplet, Calculator, Activity, Moon, Zap, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import GlassCard from '../ui/GlassCard';

const HealthMetrics = () => {
  const { waterIntake, setWaterIntake, addNotification } = useApp();
  
  // BMI States
  const [weight, setWeight] = useState(70); // kg
  const [height, setHeight] = useState(175); // cm
  const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
  
  const getBmiStatus = (val) => {
    if (val < 18.5) return { label: 'Underweight', color: 'text-amber-500 bg-amber-500/10' };
    if (val < 25) return { label: 'Healthy', color: 'text-emerald-500 bg-emerald-500/10' };
    if (val < 30) return { label: 'Overweight', color: 'text-amber-500 bg-amber-500/10' };
    return { label: 'Obese', color: 'text-red-500 bg-red-500/10' };
  };

  const bmiStatus = getBmiStatus(bmi);

  const incrementWater = () => {
    const nextVal = waterIntake + 250;
    setWaterIntake(nextVal);
    if (nextVal === 3000) {
      addNotification('report', 'Achievement Unlocked: Hydration Hero! You reached your 3L daily water goal.');
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
      
      {/* HEART RATE MONITOR CARD */}
      <GlassCard hoverLift={true} glowColor="red" className="p-5 border border-white/20 text-left cursor-pointer" animate={true} delay={0.1}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center">
              <Heart size={16} className="animate-heartbeat" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">Cardio Rate</h4>
              <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase">Live Pulse</span>
            </div>
          </div>
          <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-lg">Active</span>
        </div>

        <div className="flex items-baseline gap-2 mt-2">
          <span className="text-3xl font-extrabold text-slate-800 dark:text-slate-100">72</span>
          <span className="text-xs font-bold text-slate-400">bpm</span>
        </div>

        {/* Small ECG heartbeat trace */}
        <div className="h-10 mt-4 overflow-hidden relative">
          <svg className="w-full h-full text-red-500/40" viewBox="0 0 100 40">
            <motion.path
              d="M 0,20 L 30,20 L 35,10 L 40,30 L 45,5 L 50,35 L 55,20 L 100,20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ strokeDasharray: 200, strokeDashoffset: 200 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
          </svg>
        </div>
      </GlassCard>

      {/* WATER INTAKE TRACKER CARD */}
      <GlassCard hoverLift={true} glowColor="teal" className="p-5 border border-white/20 text-left" animate={true} delay={0.2}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#4FD1C5]/10 text-[#4FD1C5] flex items-center justify-center">
              <Droplet size={16} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">Water Tracker</h4>
              <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase">Daily Goal: 3.0L</span>
            </div>
          </div>
          <button
            onClick={incrementWater}
            className="text-[10px] font-bold bg-[#4FD1C5] text-[#083154] px-2.5 py-1 rounded-xl shadow hover:bg-[#5be0d4] transition-colors cursor-pointer"
          >
            + 250ml
          </button>
        </div>

        <div className="flex items-baseline gap-1 mt-2">
          <span className="text-3xl font-extrabold text-[#0F4C81] dark:text-[#4FD1C5]">
            {(waterIntake / 1000).toFixed(2)}
          </span>
          <span className="text-xs font-bold text-slate-400">Liters</span>
        </div>

        {/* Dynamic Liquid Visual bar */}
        <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full mt-5 overflow-hidden border border-slate-200/50 dark:border-slate-800">
          <motion.div 
            className="h-full bg-gradient-to-r from-[#4FD1C5] to-[#0F4C81] rounded-full"
            animate={{ width: `${Math.min((waterIntake / 3000) * 100, 100)}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </GlassCard>

      {/* BMI CALCULATOR CARD */}
      <GlassCard hoverLift={true} glowColor="purple" className="p-5 border border-white/20 text-left" animate={true} delay={0.3}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#7C3AED]/10 text-[#7C3AED] flex items-center justify-center">
              <Calculator size={16} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">BMI Index</h4>
              <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase">Live Calculator</span>
            </div>
          </div>
          <span className={`text-[9px] font-bold px-2 py-0.5 rounded-lg ${bmiStatus.color}`}>
            {bmiStatus.label}
          </span>
        </div>

        {/* Calculator inputs grid */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label className="text-[9px] font-bold text-slate-400 uppercase">Height (cm)</label>
            <input 
              type="number"
              value={height}
              onChange={(e) => setHeight(Number(e.target.value))}
              className="w-full bg-white/40 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 px-2.5 py-1 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 mt-0.5 outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="text-[9px] font-bold text-slate-400 uppercase">Weight (kg)</label>
            <input 
              type="number"
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
              className="w-full bg-white/40 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 px-2.5 py-1 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 mt-0.5 outline-none focus:border-primary"
            />
          </div>
        </div>

        <div className="flex items-baseline gap-1 mt-1 border-t border-slate-200/50 dark:border-slate-800/40 pt-2.5">
          <span className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">{bmi}</span>
          <span className="text-[10px] font-bold text-slate-400">Score</span>
        </div>
      </GlassCard>

      {/* Radial Sleep quality */}
      <GlassCard hoverLift={true} glowColor="purple" className="p-5 border border-white/20 text-left" animate={true} delay={0.4}>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#7C3AED]/10 text-[#7C3AED] flex items-center justify-center">
              <Moon size={16} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">Sleep Score</h4>
              <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase">Radial Analysis</span>
            </div>
          </div>
          <span className="text-[10px] font-bold text-[#7C3AED] bg-[#7C3AED]/10 px-2 py-0.5 rounded-lg">84%</span>
        </div>

        <div className="flex items-center justify-between mt-2.5">
          <div className="text-left">
            <span className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">7h 24m</span>
            <span className="block text-[9px] font-semibold text-slate-400 uppercase">Total Rest Time</span>
          </div>

          {/* Mini Radial SVG circle */}
          <div className="w-12 h-12 relative flex items-center justify-center shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="3" className="text-slate-100 dark:text-slate-800" fill="transparent" />
              <circle cx="24" cy="24" r="20" stroke="#7C3AED" strokeWidth="3" strokeDasharray={2*Math.PI*20} strokeDashoffset={2*Math.PI*20*(1-0.84)} fill="transparent" />
            </svg>
            <span className="absolute text-[8px] font-extrabold text-slate-700 dark:text-slate-300">84%</span>
          </div>
        </div>
      </GlassCard>

      {/* BLOOD PRESSURE CARD */}
      <GlassCard hoverLift={true} glowColor="teal" className="p-5 border border-white/20 text-left" animate={true} delay={0.5}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-teal-500/10 text-teal-500 flex items-center justify-center">
              <Activity size={16} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">Blood Pressure</h4>
              <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase">Weekly Avg</span>
            </div>
          </div>
          <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-lg">Normal</span>
        </div>

        <div className="flex items-baseline gap-2 mt-2">
          <span className="text-3xl font-extrabold text-slate-800 dark:text-slate-100">120/80</span>
          <span className="text-xs font-bold text-slate-400">mmHg</span>
        </div>
        <p className="text-[10px] text-slate-400 font-semibold mt-4">Pressure metrics indicate optimal diastolic alignment.</p>
      </GlassCard>

      {/* EXERCISE STREAK COUNTER */}
      <GlassCard hoverLift={true} glowColor="orange" className="p-5 border border-white/20 text-left" animate={true} delay={0.6}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
              <Zap size={16} className="animate-pulse" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">Streak Count</h4>
              <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase">Consistency</span>
            </div>
          </div>
          <span className="text-[10px] font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-lg">Excellent</span>
        </div>

        <div className="flex items-center justify-between mt-3">
          <div className="text-left">
            <span className="text-3xl font-extrabold text-slate-800 dark:text-slate-100">5 Days</span>
            <span className="block text-[9px] font-semibold text-slate-400 uppercase mt-1">Exercise streak</span>
          </div>
          <div className="p-2 rounded-xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-orange-500 border border-orange-500/20 flex items-center gap-1">
            <Sparkles size={14} />
            <span className="text-[9px] font-extrabold uppercase">LEVEL 3</span>
          </div>
        </div>
      </GlassCard>

    </div>
  );
};

export default HealthMetrics;
