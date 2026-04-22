import React from 'react';
import { motion } from 'framer-motion';

const GallerySection = () => {
  // Using HQ thumbnails that are known to be stable if available. 
  // If hqdefault is missing, it shows 'NOT AVAILABLE'. switching to 0.jpg (most reliable)
  const images = [
    "https://img.youtube.com/vi/TYhrTRtBkQg/0.jpg",
    "https://img.youtube.com/vi/Py3bYb2g8cA/0.jpg",
    "https://img.youtube.com/vi/5Ei6GhRiNmo/0.jpg",
    "https://img.youtube.com/vi/c-1xZGZCv3g/0.jpg",
    "https://img.youtube.com/vi/AHIdfllHvcw/0.jpg",
    "https://img.youtube.com/vi/lszyCX5etvQ/0.jpg"
  ];

  return (
    <div className="py-20">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div className="space-y-4">
           <p className="text-mission text-primary">// Captured_Signals_Colombo</p>
           <h2 className="text-7xl md:text-9xl font-black tracking-tighter uppercase leading-none glow-red italic">Street<br/>Intelligence</h2>
        </div>
        <div className="btn-system text-[10px] hidden md:block">
            VERIFIED_ARCHIVE_S7
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="group relative border border-white/10 aspect-[4/3] md:aspect-square overflow-hidden bg-neutral-900"
          >
            <motion.img 
                src={img} 
                alt="Archive Signal" 
                className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
            />
            
            <div className="absolute inset-x-0 bottom-0 p-8 translate-y-full group-hover:translate-y-0 transition-transform bg-black/80 backdrop-blur-md">
                <p className="text-mission text-primary mb-2">SIGNAL_0{i+1}</p>
                <p className="text-xl font-black text-white italic uppercase tracking-tighter">Live_Recording_24</p>
            </div>

            <div className="absolute top-6 right-6 w-12 h-[1px] bg-primary/20 group-hover:bg-primary transition-colors" />
            <div className="absolute top-6 right-6 h-12 w-[1px] bg-primary/20 group-hover:bg-primary transition-colors text-white" />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default GallerySection;
