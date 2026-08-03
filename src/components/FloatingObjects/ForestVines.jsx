import React from 'react';
import { motion } from 'framer-motion';
import './ForestVines.css';

export const HangingVinesTop = () => {
  return (
    <div className="hanging-vines-top" aria-hidden="true">
      <svg viewBox="0 0 1440 120" fill="none" preserveAspectRatio="none" className="hanging-vines-svg">
        {/* Vine branches and leaves */}
        <path d="M0,0 Q120,40 240,10 Q360,60 480,20 Q600,70 720,15 Q840,65 960,25 Q1080,75 1200,10 Q1320,50 1440,0 L1440,0 L0,0 Z" fill="rgba(46, 125, 50, 0.15)" />
        <path d="M0,0 C150,50 300,10 450,45 C600,80 750,20 900,55 C1050,90 1200,30 1440,0" stroke="#34A853" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6" />
        
        {/* Hanging Leaf Motifs */}
        <g fill="#34A853" opacity="0.75">
          {/* Leaf 1 */}
          <path d="M120,40 C115,55 120,65 125,60 C130,55 125,45 120,40 Z" />
          <path d="M240,10 C235,30 240,40 245,35 C250,30 245,15 240,10 Z" fill="#C9A84C" />
          {/* Leaf 2 */}
          <path d="M480,20 C470,45 478,60 485,52 C490,45 485,28 480,20 Z" />
          <path d="M600,70 C595,85 602,95 608,90 C612,82 605,75 600,70 Z" fill="#C9A84C" />
          {/* Leaf 3 */}
          <path d="M840,65 C830,90 838,100 845,92 C850,85 845,70 840,65 Z" />
          <path d="M1080,75 C1075,95 1082,105 1088,98 C1092,90 1085,80 1080,75 Z" fill="#34A853" />
          {/* Leaf 4 */}
          <path d="M1320,50 C1315,70 1322,80 1328,72 C1332,65 1325,55 1320,50 Z" fill="#C9A84C" />
        </g>
      </svg>
    </div>
  );
};

export const FloatingForestLeaves = () => {
  const leaves = [
    { left: '5%', delay: 0, duration: 12, size: 22, icon: '🌿' },
    { left: '18%', delay: 3, duration: 15, size: 18, icon: '🍃' },
    { left: '35%', delay: 1, duration: 10, size: 26, icon: '🌱' },
    { left: '52%', delay: 4, duration: 14, size: 20, icon: '🌿' },
    { left: '70%', delay: 2, duration: 11, size: 24, icon: '🍃' },
    { left: '88%', delay: 5, duration: 13, size: 20, icon: '🌱' },
  ];

  return (
    <div className="floating-forest-leaves" aria-hidden="true">
      {leaves.map((leaf, index) => (
        <motion.div
          key={index}
          className="floating-leaf-particle"
          style={{
            left: leaf.left,
            fontSize: `${leaf.size}px`,
          }}
          animate={{
            y: ['0vh', '100vh'],
            x: ['-20px', '20px', '-20px'],
            rotate: [0, 360],
            opacity: [0, 0.7, 0.7, 0],
          }}
          transition={{
            duration: leaf.duration,
            delay: leaf.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {leaf.icon}
        </motion.div>
      ))}
    </div>
  );
};
