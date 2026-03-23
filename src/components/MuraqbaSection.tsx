"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Eye, Heart, Wind, Moon, Sparkles, ArrowRight, X, Play, Pause, RotateCcw } from "lucide-react";

export default function MuraqbaSection() {
  const [isMeditating, setIsMeditating] = useState(false);
  const [timer, setTimer] = useState(300); // 5 minutes
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale">("inhale");

  useEffect(() => {
    let interval: any;
    if (isActive && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, timer]);

  useEffect(() => {
    if (!isActive) return;
    const phaseInterval = setInterval(() => {
      setPhase((prev) => {
        if (prev === "inhale") return "hold";
        if (prev === "hold") return "exhale";
        return "inhale";
      });
    }, 4000);
    return () => clearInterval(phaseInterval);
  }, [isActive]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const steps = [
    {
      title: "Preparation",
      description: "Find a quiet space, sit comfortably, and close your eyes. Ensure your heart is present.",
      icon: Moon,
      color: "text-indigo-400"
    },
    {
      title: "Breath Awareness",
      description: "Breathe deeply and slowly. With each breath, feel the presence of Allah's mercy surrounding you.",
      icon: Wind,
      color: "text-emerald-400"
    },
    {
      title: "Heart Connection",
      description: "Focus on your heart. Visualize the name 'Allah' written in light upon it.",
      icon: Heart,
      color: "text-rose-400"
    },
    {
      title: "Divine Presence",
      description: "Maintain the awareness that Allah is watching you, hearing you, and with you.",
      icon: Eye,
      color: "text-gold"
    }
  ];

  return (
    <section id="muraqba" className="py-24 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-xs mb-4 block">
            Spiritual Excellence • Ihsan
          </span>
          <h2 className="text-4xl md:text-6xl font-display text-parchment mb-8 leading-tight">
            The Art of <span className="text-gold italic">Muraqba</span>
          </h2>
          <p className="text-parchment/60 text-lg mb-10 leading-relaxed font-light">
            Muraqba is the Islamic practice of deep meditation and mindfulness. 
            It is the state of being aware that Allah is always watching over us, 
            leading to a heart filled with tranquility and Divine love.
          </p>

          <div className="space-y-6">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-6 p-6 glass rounded-3xl hover:bg-white/10 transition-colors group"
              >
                <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 ${step.color} group-hover:scale-110 transition-transform`}>
                  <step.icon size={24} />
                </div>
                <div>
                  <h4 className="text-parchment font-bold mb-1">{step.title}</h4>
                  <p className="text-parchment/40 text-sm leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-square glass rounded-[60px] p-12 flex flex-col items-center justify-center text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gold/5 blur-[100px] rounded-full animate-pulse" />
            
            <Sparkles className="text-gold mb-8 animate-bounce" size={48} />
            <h3 className="text-3xl font-display text-parchment mb-6">Start Your Journey</h3>
            <p className="text-parchment/50 mb-10 max-w-xs mx-auto text-sm leading-relaxed italic">
              &quot;Verily, in the remembrance of Allah do hearts find rest.&quot; <br />
              <span className="text-[10px] uppercase tracking-widest mt-2 block">— Ar-Ra&apos;d 13:28</span>
            </p>
            
            <button 
              onClick={() => setIsMeditating(true)}
              className="px-8 py-4 gold-gradient text-ink font-bold rounded-full hover:scale-105 transition-transform flex items-center gap-2"
            >
              Begin Meditation <ArrowRight size={18} />
            </button>
          </div>

          {/* Decorative floating elements */}
          <div className="absolute -top-10 -right-10 w-32 h-32 glass rounded-full flex items-center justify-center animate-spin-slow">
            <div className="text-gold font-arabic text-2xl">ذكر</div>
          </div>
          <div className="absolute -bottom-6 -left-6 w-24 h-24 glass rounded-full flex items-center justify-center animate-bounce-slow">
            <div className="text-gold font-arabic text-xl">حب</div>
          </div>
        </motion.div>
      </div>

      {/* Meditation Modal */}
      <AnimatePresence>
        {isMeditating && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { setIsMeditating(false); setIsActive(false); }}
              className="absolute inset-0 bg-ink/95 backdrop-blur-md"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl glass rounded-[40px] p-8 md:p-16 text-center overflow-hidden"
            >
              <button 
                onClick={() => { setIsMeditating(false); setIsActive(false); }}
                className="absolute top-8 right-8 text-parchment/30 hover:text-gold transition-colors"
              >
                <X size={24} />
              </button>

              <div className="mb-12">
                <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-bold block mb-4">Divine Presence • Muraqba</span>
                <h3 className="text-4xl font-display text-parchment">Mindful Reflection</h3>
              </div>

              {/* Breathing Circle */}
              <div className="relative w-64 h-64 mx-auto mb-16 flex items-center justify-center">
                <motion.div 
                  animate={{ 
                    scale: isActive ? (phase === "inhale" ? 1.5 : phase === "hold" ? 1.5 : 1) : 1,
                    opacity: isActive ? (phase === "inhale" ? 0.4 : phase === "hold" ? 0.6 : 0.2) : 0.2
                  }}
                  transition={{ duration: 4, ease: "easeInOut" }}
                  className="absolute inset-0 bg-gold rounded-full blur-3xl"
                />
                <div className="relative z-10 flex flex-col items-center">
                  <span className="text-6xl font-display text-parchment mb-2">{formatTime(timer)}</span>
                  <AnimatePresence mode="wait">
                    <motion.span 
                      key={phase}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-gold text-xs uppercase tracking-[0.3em] font-bold"
                    >
                      {isActive ? phase : "Ready"}
                    </motion.span>
                  </AnimatePresence>
                </div>
                
                {/* Progress Ring */}
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle
                    cx="128"
                    cy="128"
                    r="120"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-white/5"
                  />
                  <motion.circle
                    cx="128"
                    cy="128"
                    r="120"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeDasharray="754"
                    animate={{ strokeDashoffset: 754 - (754 * timer) / 300 }}
                    transition={{ duration: 1, ease: "linear" }}
                    className="text-gold"
                  />
                </svg>
              </div>

              <div className="flex items-center justify-center gap-8">
                <button 
                  onClick={() => { setTimer(300); setIsActive(false); }}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-parchment/50 hover:text-gold hover:border-gold/50 transition-all"
                >
                  <RotateCcw size={20} />
                </button>
                <button 
                  onClick={() => setIsActive(!isActive)}
                  className="w-20 h-20 rounded-full gold-gradient flex items-center justify-center text-ink hover:scale-110 transition-transform shadow-2xl shadow-gold/20"
                >
                  {isActive ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
                </button>
                <div className="w-12 h-12" /> {/* Spacer */}
              </div>

              <p className="mt-12 text-parchment/40 text-sm italic leading-relaxed max-w-xs mx-auto">
                {isActive 
                  ? "Focus on your heart. With every breath, remember Allah." 
                  : "Press play to begin your 5-minute journey of Divine connection."}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
