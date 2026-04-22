import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, ShieldAlert, FileText, Crosshair, Zap, Activity } from 'lucide-react';
import { members } from '../../../data/content';

const MemberRoomUI = ({ member, onClose }) => {
  const [showStage, setShowStage] = useState(false);

  if (!member) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/98 backdrop-blur-2xl flex items-center justify-center p-2 md:p-10 overflow-y-auto"
    >
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 md:top-8 md:right-8 text-white/40 hover:text-red-500 z-[120] p-4 transition-transform hover:scale-125"
      >
        <X size={44} />
      </button>

      {/* MODAL WRAPPER - Aggressive Beveled Style */}
      <div className="max-w-5xl w-full bg-neutral-950 border border-primary/20 shadow-[0_0_100px_rgba(255,42,0,0.15)] relative overflow-hidden flex flex-col md:flex-row h-full max-h-[90vh] md:h-[620px]">
        
        {/* BEVELED STATUS BAR */}
        <div className="hidden md:flex w-16 bg-primary flex-col items-center py-8 gap-12 shrink-0 relative">
            <Zap className="text-black" size={24} />
            <div className="flex-1 w-[1px] bg-black/30" />
            <p className="rotate-90 whitespace-nowrap text-[9px] font-black tracking-[0.8em] text-black uppercase">SECTOR_ID_0{members.indexOf(member) + 1}</p>
        </div>

        {/* DATA CORE */}
        <div className="flex-1 p-5 md:p-12 flex flex-col lg:flex-row gap-8 md:gap-14 overflow-y-auto custom-scrollbar relative">
            
            {/* TEXT DATA */}
            <div className="flex-1 space-y-8">
                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-primary font-black text-[10px] tracking-[0.5em] uppercase glow-red">
                        <Activity size={14} />
                        <span>BIO_DATA_ESTABLISHED</span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white leading-[0.85] uppercase italic glow-red break-words">
                      {member.name}
                    </h2>
                    <div className="bg-primary/5 border-l-4 border-primary px-4 py-2 inline-flex items-center gap-3">
                        <ShieldAlert size={16} className="text-primary" />
                        <span className="text-[10px] text-primary font-black uppercase tracking-[0.3em]">Rank: Undisputed</span>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/[0.02] p-6 border border-white/5 group hover:border-primary/30 transition-colors">
                        <p className="text-mission text-white/30 mb-2">Sonic_Theme</p>
                        <p className="text-xl md:text-2xl font-black text-white italic uppercase tracking-tighter glow-red">{member.theme}</p>
                    </div>
                    <div className="bg-white/[0.02] p-6 border border-white/5 group hover:border-primary/30 transition-colors">
                        <p className="text-mission text-white/30 mb-2">Sector_Aura</p>
                        <div className="flex items-center gap-4">
                            <div className="w-5 h-5 rounded-full shadow-[0_0_15px_rgba(255,255,255,0.2)]" style={{ backgroundColor: member.aura }} />
                            <p className="text-sm font-black text-white font-mono uppercase tracking-widest">{member.aura}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-black/50 p-8 border border-white/10 relative group">
                    <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary/20 group-hover:border-primary transition-colors" />
                    <p className="text-mission text-primary mb-6 flex items-center gap-3">
                        <FileText size={14} /> Intelligence_Summary
                    </p>
                    <div className="text-white/70 text-sm md:text-lg leading-relaxed font-mono">
                        {member.bio}
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                  <button 
                    onClick={() => setShowStage(true)}
                    className="btn-system text-sm flex-1 flex items-center justify-center gap-4 py-6"
                  >
                        <Play size={22} fill="currentColor" />
                        <span>INITIATE STAGE</span>
                  </button>
                  
                  <button 
                    onClick={() => { onClose(); window.dispatchEvent(new CustomEvent('open-fanzone')); }}
                    className="flex-1 flex items-center justify-center gap-4 border-2 border-white/10 text-white font-black uppercase tracking-[0.4em] hover:text-primary hover:border-primary transition-all text-xs italic py-6"
                  >
                        <Crosshair size={22} />
                        <span>OPEN_ARCHIVE</span>
                  </button>
                </div>
            </div>

            {/* ARTIST VISUAL */}
            <div className="lg:w-[400px] shrink-0 group relative overflow-hidden flex flex-col">
                <div className="flex-1 bg-black border border-white/10 relative overflow-hidden">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000 scale-[1.05] group-hover:scale-100"
                    />
                    <div className="absolute inset-0 pointer-events-none border-[1px] border-primary/30 m-8 flex items-center justify-center group-hover:border-primary/60 transition-all">
                        <Crosshair className="text-primary/5 group-hover:text-primary/10" size={300} strokeWidth={0.5} />
                    </div>
                </div>
                <div className="mt-4 p-5 border border-white/10 bg-white/[0.02] flex justify-between items-center text-[10px] font-mono text-white/40 uppercase tracking-[0.5em]">
                    <span>SEC_DATA: RASHTHIYADU</span>
                    <div className="w-2.5 h-2.5 bg-primary rounded-full animate-ping shadow-[0_0_10px_var(--primary)]" />
                </div>
            </div>
        </div>
      </div>

      {/* VIDEO STAGE */}
      <AnimatePresence>
        {showStage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-[200] flex flex-col bg-black/98 p-4 md:p-20 items-center justify-center"
          >
              <div className="w-full max-w-6xl aspect-video relative bg-neutral-950 border border-primary/30 shadow-[0_0_150px_rgba(255,42,0,0.3)]">
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src={`https://www.youtube.com/embed/${member.songId}?autoplay=1&controls=1&rel=0&modestbranding=1`}
                    title={member.name}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                  
                  {/* CRT Decor */}
                  <div className="absolute inset-x-0 top-0 h-[10%] bg-gradient-to-b from-primary/10 to-transparent pointer-events-none" />
                  <div className="absolute inset-x-0 bottom-0 h-[10%] bg-gradient-to-t from-primary/10 to-transparent pointer-events-none" />
              </div>
              
              <button 
                onClick={() => setShowStage(false)}
                className="btn-system mt-12 text-sm"
              >
                 RETURN_TO_SECTOR
              </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default MemberRoomUI;
