import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, User, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const AIHealthAssistant = () => {
  const { speakText, language } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, sender: 'bot', text: 'Hello! I am your MediSphere AI Health Assistant. How can I assist you today?' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Pre-configured questions
  const SUGGESTIONS = [
    { text: "Improve my sleep score?", value: "How can I improve my sleep score?" },
    { text: "Low-glycemic breakfast?", value: "Give me ideas for a low-glycemic breakfast." },
    { text: "Home treatment for muscle strain?", value: "What is the recommended home treatment for a mild calf muscle strain?" }
  ];

  const RESPONSES = {
    "how can i improve my sleep score?": "To improve your sleep score: 1. Maintain a consistent bedtime. 2. Limit screens for 1 hour before sleep (blue light disrupts melatonin production). 3. Keep your bedroom cool (~65°F/18°C). 4. Avoid heavy meals and caffeine late in the day.",
    "give me ideas for a low-glycemic breakfast.": "Try a vegetable omelet cooked in olive oil with a side of avocado, or a bowl of steel-cut oatmeal topped with walnuts, chia seeds, and fresh berries. These release glucose slowly, preventing energy crashes.",
    "what is the recommended home treatment for a mild calf muscle strain?": "Use the R.I.C.E protocol: 1. Rest from strenuous activities. 2. Ice the area for 15 minutes, 3-4 times daily. 3. Compress with a light bandage. 4. Elevate the leg. If pain persists or swelling increases, please consult your physician.",
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (textToSend) => {
    if (!textToSend.trim()) return;

    const userMsg = { id: Date.now(), sender: 'user', text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking and replying
    setTimeout(() => {
      setIsTyping(false);
      const query = textToSend.trim().toLowerCase();
      let replyText = "I'm analyzing your request. For custom inquiries, please consult our clinical team, or select one of the quick suggestions for instant guidance.";

      // Look up pre-defined responses
      for (const [key, val] of Object.entries(RESPONSES)) {
        if (query.includes(key) || key.includes(query)) {
          replyText = val;
          break;
        }
      }

      const botMsg = { id: Date.now() + 1, sender: 'bot', text: replyText };
      setMessages(prev => [...prev, botMsg]);
      speakText(replyText);
    }, 1500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[999]">
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="w-[340px] sm:w-[380px] h-[480px] glass-panel-heavy rounded-3xl overflow-hidden flex flex-col border border-white/30 shadow-2xl relative"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-primary to-teal-600 dark:from-[#0F4C81] dark:to-[#4FD1C5]/80 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center">
                  <Bot size={18} />
                </div>
                <div className="text-left leading-none">
                  <h4 className="text-xs font-bold">MediSphere Assistant</h4>
                  <span className="text-[8px] font-bold text-white/70 uppercase tracking-widest mt-0.5">AI Engine active</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/30 dark:bg-slate-950/10">
              {messages.map((m) => (
                <div 
                  key={m.id}
                  className={`flex gap-2.5 ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                    m.sender === 'user' ? 'bg-indigo-600 text-white' : 'bg-primary text-white dark:bg-[#4FD1C5] dark:text-[#083154]'
                  }`}>
                    {m.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
                  </div>
                  <div className={`max-w-[75%] p-3 rounded-2xl text-xs font-medium leading-relaxed text-left ${
                    m.sender === 'user'
                      ? 'bg-indigo-600 text-white rounded-tr-none'
                      : 'bg-white/70 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-tl-none shadow-sm'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-primary text-white dark:bg-[#4FD1C5] dark:text-[#083154] flex items-center justify-center shrink-0">
                    <Bot size={14} />
                  </div>
                  <div className="p-3 bg-white/70 dark:bg-slate-800/60 rounded-2xl rounded-tl-none flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500 animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500 animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500 animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Suggestions Panel */}
            {messages.length === 1 && !isTyping && (
              <div className="p-3 border-t border-slate-200/50 dark:border-slate-800/40 bg-white/20">
                <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400 pl-1">Suggested Inquiries</span>
                <div className="flex flex-col gap-1.5 mt-1.5">
                  {SUGGESTIONS.map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(s.value)}
                      className="w-full text-left px-3 py-1.5 rounded-xl border border-slate-200/60 dark:border-slate-800 hover:border-primary/40 dark:hover:border-secondary/40 text-[10px] font-semibold text-[#0F4C81] dark:text-[#72f3e7] hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <Sparkles size={10} className="shrink-0" />
                      <span>{s.text}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Bar */}
            <div className="p-3 border-t border-slate-200/50 dark:border-slate-800/40 flex gap-2 items-center bg-white/40 dark:bg-slate-900/40">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
                placeholder="Ask anything... (e.g. sleep, diet)"
                className="w-full bg-white/60 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/80 px-3.5 py-2 rounded-xl text-xs font-semibold focus:border-primary outline-none transition-all"
              />
              <button
                onClick={() => handleSend(input)}
                className="p-2 rounded-xl bg-primary hover:bg-primary-hover text-white flex items-center justify-center shrink-0 cursor-pointer shadow-md"
              >
                <Send size={14} />
              </button>
            </div>
          </motion.div>
        ) : (
          /* Floating Bubble Launcher */
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="p-4 rounded-full bg-gradient-to-tr from-[#0F4C81] to-[#4FD1C5] hover:shadow-neon-teal text-white flex items-center justify-center border border-white/20 shadow-2xl cursor-pointer relative"
          >
            <MessageSquare size={20} />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#7C3AED] border border-white" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AIHealthAssistant;
