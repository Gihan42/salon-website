import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { TESTIMONIALS } from '../../config/constants';
import './Testimonials.css';

const StarRating = ({ rating }) => (
  <div className="stars" aria-label={`${rating} stars`}>
    {Array.from({ length: 5 }).map((_, i) => (
      <span key={i} style={{ color: i < rating ? 'var(--gold)' : 'var(--black-elevated)' }}>★</span>
    ))}
  </div>
);

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="testimonials section-dark" id="testimonials" ref={ref}>
      <div className="testimonials__top-line" />

      <div className="container">
        <motion.div
          className="testimonials__header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Client Love</p>
          <h2 className="section-title">What They <span>Say</span></h2>
        </motion.div>

        <motion.div
          className="testimonials__carousel"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {/* Main testimonial */}
          <div className="testimonials__main">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                className="testimonials__card glass-card"
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.4 }}
              >
                <div className="testimonials__quote-icon">"</div>
                <StarRating rating={TESTIMONIALS[current].rating} />
                <p className="testimonials__text">{TESTIMONIALS[current].text}</p>
                <div className="testimonials__author">
                  <div className="testimonials__avatar">
                    {TESTIMONIALS[current].avatar}
                  </div>
                  <div>
                    <p className="testimonials__name">{TESTIMONIALS[current].name}</p>
                    <p className="testimonials__role">{TESTIMONIALS[current].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="testimonials__nav">
              <button className="testimonials__nav-btn" onClick={prev} aria-label="Previous">←</button>
              <div className="testimonials__dots">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    className={`testimonials__dot ${i === current ? 'testimonials__dot--active' : ''}`}
                    onClick={() => setCurrent(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button className="testimonials__nav-btn" onClick={next} aria-label="Next">→</button>
            </div>
          </div>

          {/* Side cards */}
          <div className="testimonials__side">
            {TESTIMONIALS.filter((_, i) => i !== current).slice(0, 2).map((t, i) => (
              <motion.div
                key={t.id}
                className="testimonials__side-card glass-card"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setCurrent(TESTIMONIALS.indexOf(t))}
              >
                <StarRating rating={t.rating} />
                <p className="testimonials__side-text">
                  {t.text.substring(0, 80)}...
                </p>
                <div className="testimonials__author">
                  <div className="testimonials__avatar testimonials__avatar--small">{t.avatar}</div>
                  <span className="testimonials__name">{t.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
