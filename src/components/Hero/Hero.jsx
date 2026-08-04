import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { FiFeather, FiCompass } from 'react-icons/fi';
import heroBg from '../../assets/images/hero_bg.png';
import Floating3DCanvas from '../FloatingObjects/Floating3DCanvas';
import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 600], [0, 150]);
  const opacityHero = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    // GSAP stagger animation on mount
    const tl = gsap.timeline({ delay: 0.3 });
    tl.fromTo('.hero__eyebrow', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' })
      .fromTo('.hero__title', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.3')
      .fromTo('.hero__subtitle', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
      .fromTo('.hero__ctas', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
      .fromTo('.hero__scroll-hint', { opacity: 0 }, { opacity: 1, duration: 0.5 }, '-=0.1');
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef}>
      {/* Parallax Background */}
      <motion.div
        className="hero__bg"
        style={{ y: yBg }}
      >
        <img src={heroBg} alt="Salon Trim Interior" />
        <div className="hero__bg-overlay" />
      </motion.div>

      {/* Floating 3D React Three Fiber canvas element */}
      <Floating3DCanvas />

      {/* Floating decorative orbs */}
      <div className="hero__orb hero__orb--1" />
      <div className="hero__orb hero__orb--2" />
      <div className="hero__orb hero__orb--3" />

      {/* Floating particles */}
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="hero__particle" style={{
          left: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 8}s`,
          animationDuration: `${6 + Math.random() * 6}s`,
          width: `${2 + Math.random() * 3}px`,
          height: `${2 + Math.random() * 3}px`,
        }} />
      ))}

      {/* Floating decorative elements */}
      <motion.div
        className="hero__float-scissors"
        animate={{ y: [-10, 10, -10], rotate: [-5, 5, -5] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        ✂
      </motion.div>
      {/* Floating Botanical Vector Accents */}
      <motion.div
        className="hero__float-star hero__float-star--1"
        animate={{ y: [0, -15, 0], rotate: [0, 10, 0], opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ color: 'var(--gold)', fontSize: '1.5rem' }}
      >
        <FiFeather />
      </motion.div>
      <motion.div
        className="hero__float-star hero__float-star--2"
        animate={{ y: [0, 15, 0], rotate: [0, -10, 0], opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        style={{ color: '#34A853', fontSize: '1.3rem' }}
      >
        <FiCompass />
      </motion.div>

      {/* Content */}
      <motion.div className="hero__content" style={{ opacity: opacityHero }}>
        <div className="container">
          <div className="hero__inner">
            <p className="hero__eyebrow section-label" style={{ opacity: 0 }}>
              <FiFeather style={{ color: 'var(--gold)' }} /> Forest Botanical Sanctuary · Est. 2013
            </p>

            <h1 className="hero__title" style={{ opacity: 0 }}>
              Experience<br />
              <span className="shimmer-text">Luxury</span> At<br />
              Its Finest
            </h1>

            <p className="hero__subtitle" style={{ opacity: 0 }}>
              Where every cut is a masterpiece. Premium grooming services crafted
              with precision, passion, and unmatched artistry.
            </p>

            <div className="hero__ctas" style={{ opacity: 0 }}>
              <a
                href="#booking"
                className="btn btn-primary hero__btn"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Book Appointment</span>
                <span>→</span>
              </a>
              <a
                href="#services"
                className="btn btn-outline"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Our Services
              </a>
            </div>

            {/* Stats strip */}
            <div className="hero__stats">
              {[
                { val: '12+', label: 'Years' },
                { val: '15K+', label: 'Clients' },
                { val: '8', label: 'Artists' },
                { val: '24', label: 'Awards' },
              ].map((stat, i) => (
                <div key={i} className="hero__stat">
                  <span className="hero__stat-val">{stat.val}</span>
                  <span className="hero__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="hero__scroll-hint" style={{ opacity: 0 }}>
          <span>Scroll</span>
          <motion.div
            className="hero__scroll-line"
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
