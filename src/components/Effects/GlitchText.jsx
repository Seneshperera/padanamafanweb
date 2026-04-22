import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

const GlitchText = ({ text, className, speed = 0.3 }) => {
  return (
    <div className={cn("relative inline-block", className)}>
      <motion.span
        className="block"
        animate={{
          x: [0, -2, 2, -1, 1, 0],
          y: [0, 1, -1, 2, -2, 0],
          skew: [0, -1, 1, -0.5, 0.5, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: speed,
          ease: "linear",
          repeatType: "mirror"
        }}
      >
        {text}
      </motion.span>
      <motion.span
        className="absolute top-0 left-0 w-full h-full text-primary opacity-70 mix-blend-screen"
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)' }}
        animate={{
          x: [-2, 2, -1, 3, 0],
          y: [1, -1, 2, 0, -1],
          opacity: [0.3, 0.7, 0.2, 0.8, 0.4]
        }}
        transition={{
          repeat: Infinity,
          duration: speed * 1.5,
          ease: "linear"
        }}
      >
        {text}
      </motion.span>
      <motion.span
        className="absolute top-0 left-0 w-full h-full text-blue-500 opacity-70 mix-blend-screen"
        style={{ clipPath: 'polygon(0 55%, 100% 55%, 100% 100%, 0 100%)' }}
        animate={{
          x: [2, -3, 1, -2, 0],
          y: [-1, 2, -1, 1, 1],
          opacity: [0.4, 0.2, 0.8, 0.3, 0.7]
        }}
        transition={{
          repeat: Infinity,
          duration: speed * 1.2,
          ease: "linear"
        }}
      >
        {text}
      </motion.span>
    </div>
  );
};

export default GlitchText;
