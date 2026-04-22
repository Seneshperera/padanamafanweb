import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Calendar, MapPin } from 'lucide-react';

const ConcertSection = () => {
  return (
    <div className="py-12 md:py-24 bg-red-600 text-black overflow-hidden relative">
      {/* Moving Background Text */}
      <div className="absolute top-0 left-0 w-full overflow-hidden opacity-10 whitespace-nowrap pointer-events-none select-none">
          <motion.div 
            animate={{ x: [0, -1000] }} 
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="text-[20rem] font-black uppercase leading-none"
          >
              BEHETH CONCERT LOTUS TOWER BEHETH CONCERT LOTUS TOWER
          </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10 flex flex-col md:flex-row gap-16 items-center">
        <div className="flex-1">
           <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9] mb-8">
              The Cure <br/>Culture
           </h2>
           <div className="space-y-6">
              <div className="flex items-center gap-4 border-b border-black/20 pb-4">
                 <Calendar className="text-black" />
                 <div>
                    <p className="text-[10px] uppercase font-bold opacity-60">Deployment Date</p>
                    <p className="text-xl font-black uppercase">Season 01 / 2024</p>
                 </div>
              </div>
              <div className="flex items-center gap-4 border-b border-black/20 pb-4">
                 <MapPin className="text-black" />
                 <div>
                    <p className="text-[10px] uppercase font-bold opacity-60">Operational Zone</p>
                    <p className="text-xl font-black uppercase">Lotus Tower, Colombo</p>
                 </div>
              </div>
              <div className="flex items-center gap-4">
                 <Trophy className="text-black" />
                 <div>
                    <p className="text-[10px] uppercase font-bold opacity-60">Status</p>
                    <p className="text-xl font-black uppercase">Historic Release Recorded</p>
                 </div>
              </div>
           </div>
        </div>

        <div className="flex-1 relative">
            <div className="bg-black text-white p-1 md:p-2 -rotate-3 hover:rotate-0 transition-transform duration-500 shadow-2xl relative overflow-hidden group">
               <img 
                 src="https://assets.gpass.lk/og-image-beheth.jpg" 
                 alt="BEHETH Guardian" 
                 className="w-full grayscale brightness-75 group-hover:grayscale-0 transition-all duration-700"
               />
               <div className="p-4 md:p-6 border-t-2 border-white/10 mt-2">
                  <p className="text-xs font-mono opacity-50 uppercase mb-4 tracking-widest">MISSION_FILE: THE_CURE</p>
                  <p className="text-sm font-medium leading-relaxed italic">
                     "BEHETH isn't just a concert — it's a movement. The platform for Sri Lanka's rising hip-hop legends, paired with global Afrobeat and Amapiano vibrations."
                  </p>
               </div>
            </div>
           
           {/* Visual Element: Floating Red Bars */}
           <div className="absolute -top-10 -right-10 w-20 h-20 border-8 border-white animate-spin-slow pointer-events-none opacity-20" />
        </div>
      </div>
    </div>
  );
};

export default ConcertSection;
