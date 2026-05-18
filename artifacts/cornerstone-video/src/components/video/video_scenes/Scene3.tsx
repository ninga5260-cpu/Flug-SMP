import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { sceneTransitions } from '@/lib/video';
import sonImg from "@assets/M_1779134289705.jpg";

export function Scene3() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 100),
      setTimeout(() => setPhase(2), 600),
      setTimeout(() => setPhase(3), 1200),
      setTimeout(() => setPhase(4), 4000), // exit
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex items-center justify-between px-[10vw]"
      {...sceneTransitions.wipe}
    >
      <div className="w-1/2 relative h-[70vh] z-10 flex justify-start">
        <motion.div
          className="relative w-[80%] h-full rounded-sm overflow-hidden"
          initial={{ opacity: 0, scale: 0.9, x: -50 }}
          animate={phase >= 2 ? { opacity: 1, scale: 1, x: 0 } : { opacity: 0, scale: 0.9, x: -50 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.img 
            src={sonImg} 
            className="w-full h-full object-cover" 
            alt="Muzammil"
            animate={{ scale: [1, 1.05] }}
            transition={{ duration: 6, ease: "linear" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A202C] via-transparent to-transparent opacity-80" />
        </motion.div>
      </div>

      <div className="w-1/2 pl-12 relative z-10 text-right flex flex-col items-end">
        <motion.div
          className="text-[#D4AF37] font-body tracking-[0.2em] text-[1vw] uppercase mb-4"
          initial={{ opacity: 0, x: 20 }}
          animate={phase >= 1 ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
          transition={{ duration: 0.8, ease: "circOut" }}
        >
          The Next Generation
        </motion.div>
        
        <motion.h2
          className="font-display text-[4vw] leading-tight text-white mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={phase >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          Muzammil
        </motion.h2>

        <motion.p
          className="font-body text-[1.2vw] text-white/70 max-w-md leading-relaxed border-r-2 border-[#D4AF37] pr-6"
          initial={{ opacity: 0 }}
          animate={phase >= 3 ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1 }}
        >
          Carrying forward the vision of The Cornerstone Real Estate with modern innovation and dedication.
        </motion.p>
      </div>
    </motion.div>
  );
}
