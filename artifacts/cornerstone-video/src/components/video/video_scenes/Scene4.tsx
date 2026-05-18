import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { sceneTransitions } from '@/lib/video';

const locations = [
  "DHA Bhawalpur",
  "DHA New Multan",
  "Lake City Lahore"
];

export function Scene4() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 200),
      setTimeout(() => setPhase(2), 600),
      setTimeout(() => setPhase(3), 3200), // exit
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex flex-col items-center justify-center bg-[#1A202C]/80 backdrop-blur-sm"
      {...sceneTransitions.scaleFade}
    >
      <motion.div
        className="text-[#D4AF37] font-body tracking-[0.3em] text-[1.2vw] uppercase mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={phase >= 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.8 }}
      >
        Premium Locations
      </motion.div>

      <div className="flex flex-col gap-8 text-center w-full max-w-4xl">
        {locations.map((loc, i) => (
          <motion.div
            key={i}
            className="w-full relative py-6"
            initial={{ opacity: 0, x: -50, scale: 0.95 }}
            animate={phase >= 2 ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: -50, scale: 0.95 }}
            transition={{ duration: 0.8, ease: "circOut", delay: i * 0.2 }}
          >
            <div className="absolute inset-0 border-y border-white/5 opacity-50" />
            <h3 className="font-display text-[4vw] tracking-wider text-white relative z-10">
              {loc}
            </h3>
            <motion.div 
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-full bg-[#D4AF37]/5 blur-3xl rounded-full z-0"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
