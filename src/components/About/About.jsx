import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiFeather, FiAward, FiStar } from 'react-icons/fi';
import aboutImg from '../../assets/images/about.png';
import './About.css';

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
  };

  const imageVariants = {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.4, 0, 0.2, 1] } },
  };

  return (
    <section className="about" id="about" ref={ref}>
      {/* Background texture */}
      <div className="about__bg-orb" />

      <div className="container">
        <div className="about__grid">
          {/* Text side */}
          <motion.div
            className="about__content"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <motion.p className="section-label" variants={itemVariants}>
              Our Story
            </motion.p>

            <motion.h2 className="section-title" variants={itemVariants}>
              Crafting <span>Excellence</span><br />Since 2013
            </motion.h2>

            <motion.p className="about__text" variants={itemVariants}>
              Born from a passion for precision and a love for organic elegance,
              Salon Trim was created as a lush forest-inspired sanctuary. Surrounded
              by thriving indoor plants and soothing natural greenery, our space offers
              a serene oasis where luxury meets nature.
            </motion.p>

            <motion.p className="about__text" variants={itemVariants}>
              Our master artisans bring decades of experience, combining classic barbering
              techniques with modern styling inside an immersive, botanical atmosphere designed
              to relax your senses while we perfect your look.
            </motion.p>

            <div className="gold-divider" />

            <motion.div className="about__features" variants={itemVariants}>
              {[
                { Icon: FiFeather, title: 'Forest Sanctuary', desc: 'Lush indoor plant environment' },
                { Icon: FiAward, title: 'Award Winning', desc: '24 industry awards for excellence' },
                { Icon: FiStar, title: 'Luxury & Nature', desc: 'Black, gold & organic botanical bliss' },
              ].map(({ Icon, title, desc }, i) => (
                <motion.div
                  key={i}
                  className="about__feature glass-card"
                  variants={itemVariants}
                  whileHover={{ y: -4 }}
                >
                  <span className="about__feature-icon">
                    <Icon className="feature-vector-icon" />
                  </span>
                  <div>
                    <h4>{title}</h4>
                    <p>{desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={itemVariants}>
              <a
                href="#services"
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Explore Our Services →
              </a>
            </motion.div>
          </motion.div>

          {/* Image side */}
          <motion.div
            className="about__image-wrapper"
            variants={imageVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {/* Decorative frame */}
            <div className="about__image-frame">
              <img src={aboutImg} alt="Our skilled barber at work" className="about__image" />
              <div className="about__image-overlay" />
            </div>

            {/* Floating badge */}
            <motion.div
              className="about__badge glass-card"
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="about__badge-icon">✂</span>
              <div>
                <span className="about__badge-num">12+</span>
                <span className="about__badge-text">Years of Excellence</span>
              </div>
            </motion.div>

            {/* Gold corner accents */}
            <div className="about__corner about__corner--tl" />
            <div className="about__corner about__corner--br" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
