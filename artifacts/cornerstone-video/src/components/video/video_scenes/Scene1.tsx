import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { sceneTransitions } from '@/lib/video';
import logoImg from "@assets/1763803898315_1779134302347.jpg";

export function Scene1() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 200),
      setTimeout(() => setPhase(2), 800),
      setTimeout(() => setPhase(3), 1500),
      setTimeout(() => setPhase(4), 3200), // exit
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex flex-col items-center justify-center"
      {...sceneTransitions.fadeBlur}
    >
      <div className="relative z-10 flex flex-col items-center">
        {/* Logo Reveal */}
        <motion.div
          className="w-[30vw] aspect-[1.8] rounded-sm overflow-hidden border border-[#D4AF37]/30 shadow-2xl shadow-black/50"
          initial={{ opacity: 0, scale: 0.8, y: 50, filter: 'blur(20px)' }}
          animate={phase >= 1 ? { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, scale: 0.8, y: 50, filter: 'blur(20px)' }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <img src={logoImg} className="w-full h-full object-cover" alt="The Cornerstone Real Estate Logo" />
        </motion.div>

        <motion.div 
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          animate={phase >= 2 ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1 
            className="text-[3.5vw] font-display font-medium tracking-wide"
            initial={{ opacity: 0, y: 20 }}
            animate={phase >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, ease: "circOut", delay: 0.2 }}
          >
            THE CORNERSTONE
          </motion.h1>
          <motion.div 
            className="flex items-center justify-center gap-4 mt-2"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={phase >= 3 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="h-[1px] w-12 bg-[#D4AF37]" />
            <h2 className="text-[1.2vw] font-body tracking-[0.3em] text-[#D4AF37] uppercase">Real Estate</h2>
            <div className="h-[1px] w-12 bg-[#D4AF37]" />
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
