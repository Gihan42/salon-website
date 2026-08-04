import React from 'react';
import { motion } from 'framer-motion';
import { FiFeather, FiCompass, FiSun, FiWind } from 'react-icons/fi';
import './ForestVines.css';

const ModernLeafSVG = ({ color = '#C9A84C', size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 6px ${color}80)` }}>
    <path d="M11 20A9 9 0 0 1 2.5 8.5C3.2 5.5 6 3 9.5 3c5 0 9 4 9 9 0 3.5-2.5 6.3-5.5 7z" />
    <path d="M2.5 8.5C6 11 11 13 18.5 12" />
    <path d="M12 21v-3" />
  </svg>
);

export const HangingVinesTop = () => {
  return (
    <div className="hanging-vines-top" aria-hidden="true">
      <svg viewBox="0 0 1440 120" fill="none" preserveAspectRatio="none" className="hanging-vines-svg">
        {/* Vine branches and leaves */}
        <path d="M0,0 Q120,40 240,10 Q360,60 480,20 Q600,70 720,15 Q840,65 960,25 Q1080,75 1200,10 Q1320,50 1440,0 L1440,0 L0,0 Z" fill="rgba(201, 168, 76, 0.08)" />
        <path d="M0,0 C150,50 300,10 450,45 C600,80 750,20 900,55 C1050,90 1200,30 1440,0" stroke="#C9A84C" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.4" />
        
        {/* Hanging Leaf Motifs */}
        <g fill="#C9A84C" opacity="0.75">
          <path d="M120,40 C115,55 120,65 125,60 C130,55 125,45 120,40 Z" />
          <path d="M240,10 C235,30 240,40 245,35 C250,30 245,15 240,10 Z" fill="#C9A84C" />
          <path d="M480,20 C470,45 478,60 485,52 C490,45 485,28 480,20 Z" />
          <path d="M600,70 C595,85 602,95 608,90 C612,82 605,75 600,70 Z" fill="#C9A84C" />
          <path d="M840,65 C830,90 838,100 845,92 C850,85 845,70 840,65 Z" />
          <path d="M1080,75 C1075,95 1082,105 1088,98 C1092,90 1085,80 1080,75 Z" fill="#C9A84C" />
          <path d="M1320,50 C1315,70 1322,80 1328,72 C1332,65 1325,55 1320,50 Z" fill="#C9A84C" />
        </g>
      </svg>
    </div>
  );
};

export const FloatingForestLeaves = () => {
  const particles = [
    { left: '5%', delay: 0, duration: 12, size: 22, color: '#C9A84C' },
    { left: '18%', delay: 3, duration: 15, size: 18, color: '#34A853' },
    { left: '35%', delay: 1, duration: 10, size: 24, color: '#D4AF37' },
    { left: '52%', delay: 4, duration: 14, size: 20, color: '#C9A84C' },
    { left: '70%', delay: 2, duration: 11, size: 22, color: '#34A853' },
    { left: '88%', delay: 5, duration: 13, size: 20, color: '#D4AF37' },
  ];

  return (
    <div className="floating-forest-leaves" aria-hidden="true">
      {particles.map((p, index) => (
        <motion.div
          key={index}
          className="floating-leaf-particle"
          style={{
            left: p.left,
          }}
          animate={{
            y: ['0vh', '100vh'],
            x: ['-20px', '20px', '-20px'],
            rotate: [0, 360],
            opacity: [0, 0.7, 0.7, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <ModernLeafSVG color={p.color} size={p.size} />
        </motion.div>
      ))}
    </div>
  );
};
