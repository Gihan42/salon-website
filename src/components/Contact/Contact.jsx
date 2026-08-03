import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  SALON_NAME,
  SALON_ADDRESS,
  SALON_PHONE,
  SALON_EMAIL,
  SALON_HOURS,
  SALON_COORDINATES,
} from '../../config/constants';
import './Contact.css';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

const Contact = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const mapSrc = MAPS_API_KEY
    ? `https://www.google.com/maps/embed/v1/place?key=${MAPS_API_KEY}&q=${encodeURIComponent(SALON_ADDRESS)}&zoom=15`
    : `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.8!2d${SALON_COORDINATES.lng}!3d${SALON_COORDINATES.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNTQnNDIuNSJOIDc5wrA1MCc0OS40IkU!5e0!3m2!1sen!2slk!4v1700000000`;

  return (
    <section className="contact" id="contact" ref={ref}>
      <div className="contact__orb" />

      <div className="container">
        <motion.div
          className="contact__header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Find Us</p>
          <h2 className="section-title">Visit <span>Salon Trim</span></h2>
        </motion.div>

        <div className="contact__layout">
          {/* Info cards */}
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {[
              { icon: '📍', title: 'Address', content: SALON_ADDRESS },
              { icon: '📞', title: 'Phone', content: SALON_PHONE },
              { icon: '✉️', title: 'Email', content: SALON_EMAIL },
              { icon: '🕐', title: 'Opening Hours', content: (
                <div>
                  <p>{SALON_HOURS.weekdays}</p>
                  <p>{SALON_HOURS.saturday}</p>
                  <p>{SALON_HOURS.sunday}</p>
                </div>
              )},
            ].map((item, i) => (
              <motion.div
                key={i}
                className="contact__info-card glass-card"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <span className="contact__info-icon">{item.icon}</span>
                <div>
                  <h4>{item.title}</h4>
                  <div className="contact__info-content">{item.content}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Map */}
          <motion.div
            className="contact__map-wrap"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="contact__map-frame">
              <iframe
                title={`${SALON_NAME} Location`}
                src={mapSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="contact__map-caption">
              <span>📌</span>
              <span>{SALON_ADDRESS}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
