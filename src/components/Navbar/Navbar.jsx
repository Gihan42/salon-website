import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  FiHome, 
  FiInfo, 
  FiScissors, 
  FiImage, 
  FiUsers, 
  FiStar, 
  FiPhoneCall 
} from 'react-icons/fi';
import { NAV_LINKS } from '../../config/constants';
import './Navbar.css';

const ICON_MAP = {
  '#home': FiHome,
  '#about': FiInfo,
  '#services': FiScissors,
  '#gallery': FiImage,
  '#team': FiUsers,
  '#reviews': FiStar,
  '#contact': FiPhoneCall,
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const bottomNavRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = NAV_LINKS.map(l => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 140) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-scroll active tab into view on mobile bottom navbar
  useEffect(() => {
    if (bottomNavRef.current) {
      const activeEl = bottomNavRef.current.querySelector('.navbar__mobile-link--active');
      if (activeEl) {
        activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [activeSection]);

  const handleNavClick = (href) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookNow = () => {
    handleNavClick('#booking');
  };

  return (
    <>
      {/* Desktop & Mobile Header Bar */}
      <motion.nav
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        <div className="navbar__container">
          {/* Logo */}
          <button className="navbar__logo" onClick={() => handleNavClick('#home')} aria-label="Salon Trim Home">
            <span className="navbar__logo-icon">✂</span>
            <span className="navbar__logo-text">Salon <span>Trim</span></span>
          </button>

          {/* Desktop Nav Links (Hidden on Mobile) */}
          <ul className="navbar__links navbar__desktop-links">
            {NAV_LINKS.map((link) => {
              const IconComponent = ICON_MAP[link.href];
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <li key={link.href}>
                  <button
                    className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                    onClick={() => handleNavClick(link.href)}
                  >
                    {IconComponent && <IconComponent className="navbar__link-icon" />}
                    <span>{link.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Header CTA Button */}
          <button className="btn btn-primary navbar__cta" onClick={handleBookNow}>
            Book Now
          </button>
        </div>
      </motion.nav>

      {/* Mobile Bottom Application Navigation Dock */}
      <nav className="navbar__mobile-bottom" aria-label="Mobile Bottom Navigation">
        <div className="navbar__mobile-container" ref={bottomNavRef}>
          {NAV_LINKS.map((link) => {
            const IconComponent = ICON_MAP[link.href];
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <button
                key={link.href}
                className={`navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`}
                onClick={() => handleNavClick(link.href)}
              >
                <div className="navbar__mobile-icon-wrapper">
                  {IconComponent && <IconComponent className="navbar__mobile-icon" />}
                  {isActive && (
                    <motion.div 
                      className="navbar__mobile-active-glow" 
                      layoutId="mobileActiveGlow" 
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }} 
                    />
                  )}
                </div>
                <span className="navbar__mobile-label">{link.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
