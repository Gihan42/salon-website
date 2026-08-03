import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { TEAM } from '../../config/constants';
import './Team.css';

const Team = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="team" id="team" ref={ref}>
      {/* Decorative orb */}
      <div className="team__orb" />

      <div className="container">
        <motion.div
          className="team__header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Our Artisans</p>
          <h2 className="section-title">Meet The <span>Masters</span></h2>
          <p className="section-subtitle">
            Our team of dedicated craftsmen, each with years of expertise, ready to
            deliver your perfect look.
          </p>
        </motion.div>

        <div className="team__grid">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.id}
              className="team__card"
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              {/* Image */}
              <div className="team__card-img-wrap">
                <img src={member.image} alt={member.name} className="team__card-img" />
                <div className="team__card-img-overlay" />

                {/* Hover reveal */}
                <div className="team__card-hover">
                  <p className="team__card-speciality">
                    <span>Speciality</span>
                    {member.speciality}
                  </p>
                  <p className="team__card-experience">
                    <span>Experience</span>
                    {member.experience}
                  </p>
                  <button
                    className="btn btn-primary team__card-btn"
                    onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Book with {member.name.split(' ')[0]}
                  </button>
                </div>
              </div>

              {/* Info */}
              <div className="team__card-info glass-card">
                <h3 className="team__card-name">{member.name}</h3>
                <p className="team__card-role">{member.role}</p>
                <div className="team__card-divider" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
