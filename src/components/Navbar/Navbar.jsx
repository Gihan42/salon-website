import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS } from '../../config/constants';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = NAV_LINKS.map(l => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookNow = () => {
    handleNavClick('#booking');
  };

  const mobileNavItems = [
    { label: 'Home', href: '#home', icon: '🏠' },
    { label: 'Services', href: '#services', icon: '✂️' },
    { label: 'Gallery', href: '#gallery', icon: '🖼️' },
    { label: 'Team', href: '#team', icon: '💈' },
    { label: 'Reviews', href: '#reviews', icon: '⭐' },
    { label: 'Book', href: '#booking', icon: '📅' },
  ];

  return (
    <>
      {/* Desktop & Tablet Floating Header Navbar */}
      <motion.nav
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
      >
        <div className="navbar__container">
          {/* Logo */}
          <button className="navbar__logo" onClick={() => handleNavClick('#home')}>
            <span className="navbar__logo-icon">✂</span>
            <span className="navbar__logo-text">Salon <span>Trim</span></span>
          </button>

          {/* Desktop nav links */}
          <ul className="navbar__links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <button
                  className={`navbar__link ${activeSection === link.href.replace('#', '') ? 'navbar__link--active' : ''}`}
                  onClick={() => handleNavClick(link.href)}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <button className="btn btn-primary navbar__cta" onClick={handleBookNow}>
            Book Now
          </button>
        </div>
      </motion.nav>

      {/* Modern Mobile Bottom Navigation Bar (App-like UX) */}
      <motion.nav
        className="mobile-bottom-bar glass-card"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <div className="mobile-bottom-bar__container">
          {mobileNavItems.map((item) => {
            const id = item.href.replace('#', '');
            const isActive = activeSection === id;
            return (
              <button
                key={item.href}
                className={`mobile-bottom-bar__item ${isActive ? 'mobile-bottom-bar__item--active' : ''}`}
                onClick={() => handleNavClick(item.href)}
                aria-label={item.label}
              >
                <span className="mobile-bottom-bar__icon">{item.icon}</span>
                <span className="mobile-bottom-bar__label">{item.label}</span>
                {isActive && <motion.div className="mobile-bottom-bar__indicator" layoutId="mobileNavDot" />}
              </button>
            );
          })}
        </div>
      </motion.nav>
    </>
  );
};

export default Navbar;
