import React, { useState, useEffect, Suspense, memo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Experience from './components/Experience';
import EntryOverlay from './components/Sections/Entry/EntryOverlay';
import MemberRoomUI from './components/Sections/MemberRooms/MemberRoomUI';
import GallerySection from './components/Sections/Gallery/GallerySection';
import ConcertSection from './components/Sections/Concert/ConcertSection';
import FanInteraction from './components/Sections/FanVoices/FanInteraction';
import { audioManager } from './components/Audio/AudioManager';

const MemoizedExperience = memo(Experience);

function App() {
  const [scene, setScene] = useState('entry');
  const [activeMember, setActiveMember] = useState(null);
  const [showFanZone, setShowFanZone] = useState(false);

  useEffect(() => {
    // Hidden YT player handles main audio
    const openFanZone = () => setShowFanZone(true);
    window.addEventListener('open-fanzone', openFanZone);
    return () => window.removeEventListener('open-fanzone', openFanZone);
  }, [scene]);

  return (
    <main className="w-full h-screen bg-black overflow-hidden relative select-none">
      <div className="site-bg" />
      <div className="crt-overlay" />
      
      {/* 3D CORE Environment */}
      <div className="absolute inset-0 z-10">
        <Suspense fallback={<div className="flex items-center justify-center h-full text-primary font-black text-4xl animate-pulse italic glow-red">SYSTEM_LOADING...</div>}>
          <MemoizedExperience 
            currentScene={scene} 
            onEnterDoor={(member) => setActiveMember(member)}
          />
        </Suspense>
      </div>

      <AnimatePresence mode="wait">
        {scene === 'entry' && (
          <EntryOverlay key="entry" onEnter={() => {
            setScene('hub');
          }} />
        )}

        {activeMember && (
          <MemberRoomUI 
            key="member" 
            member={activeMember} 
            onClose={() => setActiveMember(null)} 
          />
        )}
      </AnimatePresence>

      {/* FULL-WIDTH STAGE FEED (Fixed the half-rendering issue) */}
      <AnimatePresence>
        {scene === 'hub' && showFanZone && (
          <motion.div 
            key="fanzone"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-[200] bg-black overflow-y-auto custom-scrollbar"
          >
              <div className="min-h-screen flex flex-col">
                  <header className="sticky top-0 z-[210] p-4 md:p-8 flex justify-between items-center bg-black/90 backdrop-blur-3xl border-b border-primary/20">
                      <div className="space-y-1">
                          <p className="text-mission text-primary mb-1">Sector_Operational_Media</p>
                          <h2 className="text-3xl md:text-6xl font-black italic tracking-tighter leading-none text-white uppercase glow-red">
                              STREET<span className="text-primary">_FEED</span>
                          </h2>
                      </div>
                      <button 
                          onClick={() => setShowFanZone(false)}
                          className="btn-system px-6 py-3 md:px-10 md:py-4 text-xs"
                      >
                          CLOSE_LINK [X]
                      </button>
                  </header>

                  <div className="p-4 md:p-12 space-y-24 max-w-7xl mx-auto w-full flex-1">
                      <section id="concert">
                          <ConcertSection />
                      </section>

                      <section id="voices" className="border-t border-primary/10 pt-16">
                          <FanInteraction />
                      </section>

                      <section id="gallery" className="border-t border-primary/10 pt-16 pb-32">
                          <GallerySection />
                      </section>
                  </div>
              </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Sector Navigation */}
      {scene === 'hub' && !activeMember && !showFanZone && (
         <motion.div 
           initial={{ opacity: 0, y: 50 }}
           animate={{ opacity: 1, y: 0 }}
           className="absolute bottom-12 left-0 w-full z-50 flex flex-col items-center gap-8"
         >
            <div className="flex gap-6">
                <button 
                  onClick={() => setShowFanZone(true)}
                  className="btn-system text-xl"
                >
                  STREET_FEED_01
                </button>
                <button 
                  onClick={() => setScene('entry')}
                  className="px-8 flex items-center gap-4 text-white/80 font-black uppercase text-[10px] tracking-widest hover:text-primary transition-all bg-black/40 py-2 border border-white/5"
                >
                  DISCONNECT
                </button>
            </div>
            
            <div className="bg-black/60 border border-primary/20 flex flex-col items-center px-12 py-5 backdrop-blur-xl">
                <p className="text-mission text-primary mb-3">Operational_Node_Colombo</p>
                <div className="text-4xl md:text-5xl font-black text-white italic tracking-tighter uppercase glow-red">
                    Central_Hub
                </div>
            </div>
         </motion.div>
      )}

      {/* CRT GRAIN OVERLAY */}
      <div className="fixed inset-0 pointer-events-none z-[3000] opacity-[0.05] bg-[url('https://media.giphy.com/media/Vj97qHuefUt8EYhQCv/giphy.gif')]" />

      {/* HIDDEN YOUTUBE BACKGROUND AUDIO */}
      {scene !== 'entry' && (
        <div className="fixed -top-[1000px] left-0 pointer-events-none opacity-0">
          <iframe 
            width="100" 
            height="100" 
            src="https://www.youtube.com/embed/z8nBBl08a0Q?autoplay=1&loop=1&playlist=z8nBBl08a0Q&controls=0&modestbranding=1" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          />
        </div>
      )}
    </main>
  );
}

export default App;
