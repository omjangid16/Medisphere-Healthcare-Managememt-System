import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, TrendingUp, Sparkles } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

const InteractiveCharts = () => {
  const [animate, setAnimate] = useState(false);
  const [selectedPoint, setSelectedPoint] = useState(null);

  useEffect(() => {
    // Trigger animation after mount
    setAnimate(true);
  }, []);

  const weeklyActivityData = [
    { day: 'Mon', value: 65, label: '65 bpm avg' },
    { day: 'Tue', value: 78, label: '78 bpm avg' },
    { day: 'Wed', value: 72, label: '72 bpm avg' },
    { day: 'Thu', value: 89, label: '89 bpm avg' },
    { day: 'Fri', value: 80, label: '80 bpm avg' },
    { day: 'Sat', value: 95, label: '95 bpm avg' },
    { day: 'Sun', value: 82, label: '82 bpm avg' }
  ];

  const sleepBarData = [
    { day: 'M', hrs: 6.8 },
    { day: 'T', hrs: 7.2 },
    { day: 'W', hrs: 7.5 },
    { day: 'T', hrs: 6.0 },
    { day: 'F', hrs: 8.0 },
    { day: 'S', hrs: 8.5 },
    { day: 'S', hrs: 7.8 }
  ];

  // SVG dimensions for Line Chart
  const svgWidth = 450;
  const svgHeight = 160;
  const padding = 25;

  const getCoordinates = (index, value) => {
    const x = padding + (index * (svgWidth - 2 * padding)) / (weeklyActivityData.length - 1);
    const y = svgHeight - padding - (value * (svgHeight - 2 * padding)) / 100;
    return { x, y };
  };

  // Build SVG Path
  const points = weeklyActivityData.map((d, idx) => getCoordinates(idx, d.value));
  let linePath = '';
  let fillPath = '';

  if (points.length > 0) {
    // Line Path
    linePath = `M ${points[0].x} ${points[0].y} ` + points.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ');
    // Closed Area Path for gradient fill
    fillPath = `${linePath} L ${points[points.length - 1].x} ${svgHeight - padding} L ${points[0].x} ${svgHeight - padding} Z`;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      
      {/* Activity Line Chart Widget */}
      <GlassCard className="lg:col-span-2 p-5 border border-white/20 relative" animate={true} delay={0.2}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary dark:bg-secondary/10 dark:text-secondary flex items-center justify-center">
              <Activity size={16} />
            </div>
            <div className="text-left">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Heart Rate Trend</h3>
              <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Weekly heart metrics</p>
            </div>
          </div>
          <div className="flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 rounded-lg text-[10px] font-bold text-emerald-500">
            <TrendingUp size={12} />
            <span>Good Stability</span>
          </div>
        </div>

        {/* Responsive Line Chart SVG */}
        <div className="w-full overflow-hidden">
          <svg className="w-full h-full" viewBox={`0 0 ${svgWidth} ${svgHeight}`}>
            {/* Gradients */}
            <defs>
              <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#4FD1C5" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#4FD1C5" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0F4C81" />
                <stop offset="50%" stopColor="#7C3AED" />
                <stop offset="100%" stopColor="#4FD1C5" />
              </linearGradient>
            </defs>

            {/* Horizontal Grid Lines */}
            {[25, 50, 75, 100].map((v, i) => {
              const y = svgHeight - padding - (v * (svgHeight - 2 * padding)) / 100;
              return (
                <g key={i}>
                  <line 
                    x1={padding} 
                    y1={y} 
                    x2={svgWidth - padding} 
                    y2={y} 
                    stroke="currentColor" 
                    strokeWidth="0.5" 
                    className="text-slate-200 dark:text-slate-800/80" 
                    strokeDasharray="4 4"
                  />
                  <text 
                    x={padding - 5} 
                    y={y + 3} 
                    textAnchor="end" 
                    fontSize="8" 
                    fontWeight="bold" 
                    className="fill-slate-400 dark:fill-slate-500"
                  >
                    {v}
                  </text>
                </g>
              );
            })}

            {/* Area Fill Gradient */}
            {animate && (
              <motion.path
                d={fillPath}
                fill="url(#chartGradient)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5, delay: 0.5 }}
              />
            )}

            {/* Stroke Line */}
            {animate && (
              <motion.path
                d={linePath}
                fill="none"
                stroke="url(#lineGrad)"
                strokeWidth="3.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.8, ease: "easeInOut" }}
              />
            )}

            {/* X-Axis labels & interactive dots */}
            {points.map((p, idx) => (
              <g key={idx}>
                {/* Vertical helper line on hover */}
                {selectedPoint === idx && (
                  <line 
                    x1={p.x} 
                    y1={padding} 
                    x2={p.x} 
                    y2={svgHeight - padding} 
                    stroke="#7C3AED" 
                    strokeWidth="1" 
                    strokeDasharray="2 2" 
                    className="opacity-70"
                  />
                )}

                {/* Animated Interactive node */}
                <motion.circle
                  cx={p.x}
                  cy={p.y}
                  r={selectedPoint === idx ? 7 : 4}
                  className="fill-white stroke-primary dark:stroke-secondary cursor-pointer"
                  strokeWidth="2.5"
                  onClick={() => setSelectedPoint(idx === selectedPoint ? null : idx)}
                  onMouseEnter={() => setSelectedPoint(idx)}
                  onMouseLeave={() => setSelectedPoint(null)}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 + idx * 0.1 }}
                />
                
                {/* Day labels */}
                <text
                  x={p.x}
                  y={svgHeight - 8}
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="bold"
                  className="fill-slate-400 dark:fill-slate-500"
                >
                  {weeklyActivityData[idx].day}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Selected Data tooltip */}
        <AnimatePresence>
          {selectedPoint !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 5 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute left-6 bottom-4 px-2.5 py-1 bg-[#7C3AED] text-white text-[10px] font-bold rounded-lg flex items-center gap-1.5 shadow-md"
            >
              <Sparkles size={10} />
              <span>{weeklyActivityData[selectedPoint].day}: {weeklyActivityData[selectedPoint].label}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>

      {/* Sleep Bar Chart Widget */}
      <GlassCard className="p-5 border border-white/20 text-left" animate={true} delay={0.3}>
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">Sleep Analysis</h4>
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Weekly Hours</span>
        </div>

        {/* SVG Bar representation */}
        <div className="h-28 flex items-end justify-between px-2 pt-2 relative">
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
            <div className="border-b border-slate-100 dark:border-slate-800/40 w-full h-0" />
            <div className="border-b border-slate-100 dark:border-slate-800/40 w-full h-0" />
            <div className="border-b border-slate-100 dark:border-slate-800/40 w-full h-0" />
          </div>

          {sleepBarData.map((d, idx) => {
            const maxHrs = 10;
            const barHeightPercent = (d.hrs / maxHrs) * 100;
            return (
              <div key={idx} className="flex flex-col items-center flex-1 h-full justify-end group z-10">
                <div className="text-[9px] font-bold text-slate-400 dark:text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200 mb-1">
                  {d.hrs}h
                </div>
                
                {/* Animated bar column */}
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${barHeightPercent}%` }}
                  transition={{ duration: 1.2, delay: 0.4 + idx * 0.1, ease: "easeOut" }}
                  className={`w-6 rounded-t-lg bg-gradient-to-t from-primary/80 to-[#7C3AED] dark:from-[#4FD1C5] dark:to-[#7C3AED]/70 hover:from-primary hover:to-primary/80 cursor-pointer shadow-sm relative group-hover:shadow-[0_0_8px_rgba(124,58,237,0.3)]`}
                />
                
                <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 mt-2 uppercase">
                  {d.day}
                </span>
              </div>
            );
          })}
        </div>

        <div className="border-t border-slate-200/50 dark:border-slate-800/40 mt-4 pt-3 flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase">
          <span>Target: 8.0 hrs</span>
          <span className="text-[#7C3AED]">Avg: 7.4 hrs</span>
        </div>
      </GlassCard>

    </div>
  );
};

export default InteractiveCharts;
