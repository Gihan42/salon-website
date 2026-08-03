import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { STATS } from '../../config/constants';
import './Stats.css';

const AnimatedCounter = ({ end, duration = 2.5, delay = 0 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let animationFrame;
    let startTime;
    const timeout = setTimeout(() => {
      const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        // Ease out cubic
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(easeProgress * end));
        if (progress < 1) {
          animationFrame = requestAnimationFrame(step);
        } else {
          setCount(end);
        }
      };
      animationFrame = requestAnimationFrame(step);
    }, delay * 1000);

    return () => {
      clearTimeout(timeout);
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, [end, duration, delay]);

  return <span>{count.toLocaleString()}</span>;
};

const Stats = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section className="stats section-dark" id="stats" ref={ref}>
      {/* Decorative gold line */}
      <div className="stats__line" />

      <div className="container">
        <div className="stats__grid">
          {STATS.map((stat, i) => (
            <motion.div
              key={i}
              className="stats__card glass-card"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="stats__number">
                {inView && (
                  <AnimatedCounter
                    end={stat.value}
                    duration={2.5}
                    delay={i * 0.15}
                  />
                )}
                <span className="stats__suffix">{stat.suffix}</span>
              </div>
              <div className="stats__label">{stat.label}</div>
              <div className="stats__glow" />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="stats__line stats__line--bottom" />
    </section>
  );
};

export default Stats;
