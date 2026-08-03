import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { NAV_LINKS } from '../../config/constants';
import { FiHome, FiInfo, FiScissors, FiGrid, FiUsers, FiStar, FiCalendar, FiPhoneCall } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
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
    { label: 'Home', href: '#home', Icon: FiHome },
    { label: 'About', href: '#about', Icon: FiInfo },
    { label: 'Services', href: '#services', Icon: FiScissors },
    { label: 'Gallery', href: '#gallery', Icon: FiGrid },
    { label: 'Team', href: '#team', Icon: FiUsers },
    { label: 'Reviews', href: '#reviews', Icon: FiStar },
    { label: 'Book', href: '#booking', Icon: FiCalendar },
    { label: 'Contact', href: '#contact', Icon: FiPhoneCall },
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

      {/* Modern Mobile App Bottom Dock Navigation */}
      <motion.nav
        className="mobile-bottom-dock"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <div className="mobile-bottom-dock__container">
          {mobileNavItems.map(({ label, href, Icon }) => {
            const id = href.replace('#', '');
            const isActive = activeSection === id;

            return (
              <motion.button
                key={href}
                className={`mobile-bottom-dock__item ${isActive ? 'mobile-bottom-dock__item--active' : ''}`}
                onClick={() => handleNavClick(href)}
                whileTap={{ scale: 0.88 }}
                aria-label={label}
              >
                {isActive && (
                  <motion.div
                    className="mobile-bottom-dock__active-bg"
                    layoutId="mobileAppNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <div className="mobile-bottom-dock__icon-wrap">
                  <Icon className="mobile-bottom-dock__icon" />
                </div>
                <span className="mobile-bottom-dock__label">{label}</span>
              </motion.button>
            );
          })}
        </div>
      </motion.nav>
    </>
  );
};

export default Navbar;
