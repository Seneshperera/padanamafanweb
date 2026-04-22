import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '../../UI/Logo';

const EntryOverlay = ({ onEnter }) => {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center z-50 bg-black/60 backdrop-blur-[2px]">
      {/* SCANNING FRAME DECORATION */}
      <div className="absolute inset-0 border-[20px] border-white/5 pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-1 bg-red-600/30 animate-scan pointer-events-none" />

      <Logo />
      
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-4 px-6 py-2 bg-red-600/10 border-x border-red-600/30"
      >
        <span className="text-red-500 font-bold tracking-[0.5em] text-xs uppercase animate-pulse">Baby Gahapiya</span>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.05, backgroundColor: "#FF2A00", color: "#000000" }}
        whileTap={{ scale: 0.95 }}
        transition={{ delay: 1 }}
        onClick={onEnter}
        className="mt-16 px-16 py-5 border-2 border-red-600 text-red-600 font-black text-2xl tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-[0_0_50px_rgba(255,42,0,0.4)] relative overflow-hidden group"
      >
        <span className="relative z-10 italic">Enter System</span>
        <motion.div 
          className="absolute inset-0 bg-red-600/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"
        />
      </motion.button>
      
      <div className="absolute bottom-10 right-10 flex flex-col gap-1 items-end opacity-40 text-[8px] font-mono tracking-widest uppercase">
          <span className="text-red-600">Connection: High_Bandwidth</span>
          <span>Node: Colombo_Internal</span>
          <span>Security: Declassified</span>
      </div>
    </div>
  );
};

export default EntryOverlay;
