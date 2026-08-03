import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { SERVICES } from '../../config/constants';
import './Services.css';

const Services = () => {
  const [activeCategory, setActiveCategory] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="services section-dark" id="services" ref={ref}>
      {/* Gold top border */}
      <div className="services__top-line" />

      <div className="container">
        {/* Header */}
        <motion.div
          className="services__header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Our Expertise</p>
          <h2 className="section-title">Premium <span>Services</span></h2>
          <p className="section-subtitle">
            From classic cuts to luxury treatments, every service is delivered
            with the precision of a master craftsman.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          className="services__tabs"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {SERVICES.map((cat, i) => (
            <button
              key={cat.id}
              className={`services__tab ${activeCategory === i ? 'services__tab--active' : ''}`}
              onClick={() => setActiveCategory(i)}
            >
              <span>{cat.icon}</span>
              {cat.category}
            </button>
          ))}
        </motion.div>

        {/* Service Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="services__grid"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {SERVICES[activeCategory].items.map((service, i) => (
              <motion.div
                key={service.name}
                className="services__card glass-card"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                whileHover={{ y: -8, scale: 1.01 }}
              >
                {i === 2 && <div className="services__badge">Most Popular</div>}

                <div className="services__card-icon">
                  {SERVICES[activeCategory].icon}
                </div>

                <h3 className="services__card-title">{service.name}</h3>
                <p className="services__card-desc">{service.description}</p>

                <div className="services__card-footer">
                  <div className="services__card-meta">
                    <span className="services__card-duration">⏱ {service.duration}</span>
                  </div>
                  <div className="services__card-price">
                    <span className="services__currency">LKR</span>
                    <span className="services__amount">{service.price.toLocaleString()}</span>
                  </div>
                </div>

                <button
                  className="btn btn-outline services__card-btn"
                  onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Book Now
                </button>

                {/* Card glow */}
                <div className="services__card-glow" />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Services;
