import React from 'react';
import { motion } from 'framer-motion';
import GlitchText from '../Effects/GlitchText';

const Logo = () => {
  return (
    <div className="flex flex-col items-center">
      <div className="artist-name text-5xl md:text-8xl font-black tracking-tighter text-white leading-none flex flex-col items-center">
        <GlitchText text="RASTHIYADU" className="leading-none" speed={0.2} />
        <GlitchText text="PADANAMA" className="text-red-600 leading-none" speed={0.4} />
      </div>
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        transition={{ delay: 1, duration: 1.5, ease: "circOut" }}
        className="h-1 bg-primary mt-2"
      />

    </div>
  );
};

export default Logo;
