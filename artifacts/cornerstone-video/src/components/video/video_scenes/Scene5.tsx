import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { sceneTransitions } from '@/lib/video';
import logoImg from "@assets/1763803898315_1779134302347.jpg";

export function Scene5() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 300),
      setTimeout(() => setPhase(2), 1000),
      setTimeout(() => setPhase(3), 1500),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex flex-col items-center justify-center bg-[#1A202C]"
      {...sceneTransitions.morphExpand}
    >
      <motion.div 
        className="w-[20vw] aspect-[1.8] rounded-sm overflow-hidden mb-12 shadow-xl shadow-black/40"
        initial={{ opacity: 0, y: -30 }}
        animate={phase >= 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }}
        transition={{ duration: 1, ease: "circOut" }}
      >
        <img src={logoImg} className="w-full h-full object-cover" alt="The Cornerstone Real Estate Logo" />
      </motion.div>

      <motion.div
        className="text-center flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={phase >= 2 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <h2 className="font-display text-[3.5vw] text-white mb-2">The Cornerstone</h2>
        <div className="font-body text-[#D4AF37] tracking-[0.4em] text-[1vw] uppercase mb-10">Real Estate</div>

        <motion.div 
          className="flex flex-col gap-4 text-[1.2vw] font-body text-white/80"
          initial={{ opacity: 0, y: 20 }}
          animate={phase >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3">
            <span className="text-[#D4AF37] uppercase tracking-widest text-[0.8vw]">Authorized Dealer</span>
            <span className="text-white font-medium">Imtiaz Ahmed</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[#D4AF37] uppercase tracking-widest text-[0.8vw]">Phone</span>
            <span className="text-white">03221495618</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[#D4AF37] uppercase tracking-widest text-[0.8vw]">Email</span>
            <span className="text-white">cornerstonerealestate502@gmail.com</span>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
