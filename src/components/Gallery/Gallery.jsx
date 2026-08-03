import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GALLERY_IMAGES } from '../../config/constants';
import './Gallery.css';

const Gallery = () => {
  const [lightboxImg, setLightboxImg] = useState(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const closeOnBg = (e) => {
    if (e.target === e.currentTarget) setLightboxImg(null);
  };

  return (
    <section className="gallery section-dark" id="gallery" ref={ref}>
      <div className="container">
        <motion.div
          className="gallery__header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Our Work</p>
          <h2 className="section-title">The <span>Gallery</span></h2>
          <p className="section-subtitle">
            A glimpse into the artistry and luxury that defines every visit to Salon Trim.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="gallery__grid">
          {GALLERY_IMAGES.map((img, i) => (
            <motion.div
              key={img.id}
              className={`gallery__item gallery__item--${i % 3 === 1 ? 'tall' : 'normal'}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setLightboxImg(img)}
            >
              <img src={img.src} alt={img.alt} loading="lazy" />
              <div className="gallery__item-overlay">
                <span className="gallery__item-icon">🔍</span>
                <p className="gallery__item-alt">{img.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            className="gallery__lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeOnBg}
          >
            <motion.div
              className="gallery__lightbox-inner"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <img src={lightboxImg.src} alt={lightboxImg.alt} />
              <p className="gallery__lightbox-caption">{lightboxImg.alt}</p>
              <button
                className="gallery__lightbox-close"
                onClick={() => setLightboxImg(null)}
                aria-label="Close lightbox"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
