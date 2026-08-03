import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import './ScrollTrimmer.css';

const ScrollTrimmer = () => {
  const { scrollYProgress } = useScroll();
  
  // Smooth spring physics for fluid movement
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 20,
    restDelta: 0.001,
  });

  // Map 0 -> 1 progress to vertical percentage along viewport height
  const trimmerY = useTransform(smoothProgress, [0, 1], ['80px', 'calc(100vh - 100px)']);
  const rotation = useTransform(smoothProgress, [0, 1], [0, 360]);

  return (
    <div className="scroll-trimmer-track" aria-hidden="true">
      {/* Background vertical golden guideline */}
      <div className="scroll-trimmer-line" />

      {/* Progress fill line */}
      <motion.div
        className="scroll-trimmer-fill"
        style={{ scaleY: smoothProgress }}
      />

      {/* Moving Trimmer Head */}
      <motion.div
        className="scroll-trimmer-head"
        style={{ top: trimmerY }}
      >
        {/* Glowing aura */}
        <div className="scroll-trimmer-glow" />

        {/* Trimmer SVG Icon */}
        <div className="scroll-trimmer-icon">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
            {/* Clipper / Trimmer Body */}
            <path d="M19 3H5c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 4H5V5h14v2zm-2 4H7c-1.1 0-2 .9-2 2v6c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2v-6c0-1.1-.9-2-2-2zm0 8H7v-6h10v6z"/>
            {/* Trimmer Blades */}
            <path d="M6 1h2v3H6zm4 0h2v3h-2zm4 0h2v3h-2zm4 0h2v3h-2z" fill="#E8C96E"/>
          </svg>
        </div>

        {/* Hair cut particles / leaf spark */}
        <motion.span
          className="scroll-trimmer-spark"
          style={{ rotate: rotation }}
        >
          ✦
        </motion.span>
      </motion.div>
    </div>
  );
};

export default ScrollTrimmer;
