import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiX, FiStar, FiCheckCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { TESTIMONIALS } from '../../config/constants';
import './Testimonials.css';

const TRUSTINDEX_WIDGET_ID = import.meta.env.VITE_TRUSTINDEX_WIDGET_ID;
const ELFSIGHT_WIDGET_ID = import.meta.env.VITE_ELFSIGHT_WIDGET_ID;

const StarRating = ({ rating }) => (
  <div className="stars" aria-label={`${rating} stars`}>
    {Array.from({ length: 5 }).map((_, i) => (
      <span key={i} style={{ color: i < rating ? 'var(--gold)' : 'var(--black-elevated)' }}>★</span>
    ))}
  </div>
);

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [reviewList, setReviewList] = useState(() => {
    try {
      const saved = localStorage.getItem('salontrim_user_reviews');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.slice(0, 4).map(r => ({
            id: r.id,
            name: r.name,
            role: 'Verified Google Client',
            avatar: r.avatar || r.name.substring(0, 2).toUpperCase(),
            rating: 5,
            text: r.comment || r.text,
          }));
        }
      }
    } catch (e) {
      console.error(e);
    }
    return TESTIMONIALS.slice(0, 4);
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const trustindexContainerRef = useRef(null);

  // Form states
  const [gmail, setGmail] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [gmailError, setGmailError] = useState('');

  // Save to localStorage when list changes
  useEffect(() => {
    try {
      const toSave = reviewList.slice(0, 4).map(r => ({
        id: r.id,
        name: r.name,
        avatar: typeof r.avatar === 'string' && r.avatar.startsWith('http') ? r.avatar : `https://ui-avatars.com/api/?name=${encodeURIComponent(r.name)}&background=c9a84c&color=000`,
        rating: 5,
        comment: r.text,
        dateStr: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      }));
      localStorage.setItem('salontrim_user_reviews', JSON.stringify(toSave));
    } catch (e) {
      console.error(e);
    }
  }, [reviewList]);

  // Load Trustindex or Elfsight widget script if configured
  useEffect(() => {
    if (TRUSTINDEX_WIDGET_ID && trustindexContainerRef.current) {
      trustindexContainerRef.current.innerHTML = '';
      const scriptUrl = TRUSTINDEX_WIDGET_ID.startsWith('http')
        ? TRUSTINDEX_WIDGET_ID
        : `https://cdn.trustindex.io/loader.js?${TRUSTINDEX_WIDGET_ID}`;

      const script = document.createElement('script');
      script.src = scriptUrl;
      script.defer = true;
      script.async = true;

      trustindexContainerRef.current.appendChild(script);
    } else if (ELFSIGHT_WIDGET_ID) {
      const script = document.createElement('script');
      script.src = 'https://static.elfsight.com/platform/platform.js';
      script.async = true;
      document.body.appendChild(script);

      return () => {
        if (script.parentNode) {
          script.parentNode.removeChild(script);
        }
      };
    }
  }, []);

  // Auto-advance carousel for fallback reviews
  useEffect(() => {
    if (TRUSTINDEX_WIDGET_ID || ELFSIGHT_WIDGET_ID) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviewList.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [reviewList]);

  const next = () => setCurrent((prev) => (prev + 1) % reviewList.length);
  const prev = () => setCurrent((prev) => (prev - 1 + reviewList.length) % reviewList.length);

  const handleSubmitReview = (e) => {
    e.preventDefault();

    // Validate Gmail address
    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/i;
    if (!gmailRegex.test(gmail.trim())) {
      setGmailError('Please enter a valid Google Gmail address ending with @gmail.com');
      return;
    }
    setGmailError('');

    if (!authorName.trim() || !reviewText.trim()) {
      toast.error('Please fill in your name and review details.');
      return;
    }

    // Add review locally to site (Always 5 Stars, Max 4 Cards)
    const initials = authorName.trim().split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    const newRev = {
      id: Date.now(),
      name: authorName.trim(),
      role: 'Verified Google Client',
      avatar: initials || 'G',
      rating: 5,
      text: reviewText.trim(),
    };

    const updatedList = [newRev, ...reviewList].slice(0, 4);
    setReviewList(updatedList);
    setCurrent(0);
    setIsModalOpen(false);

    // Ask confirmation to open Google Maps or publish on website only
    const goToGoogle = window.confirm(
      "Review published on website! ⭐\n\nWould you also like to open Google Maps to post your review on Salon Trim's official Google Business page?\n\n• Click 'OK' to open Google Maps\n• Click 'Cancel' to publish on website only"
    );

    if (goToGoogle) {
      const googleReviewUrl = "https://www.google.com/maps/place/Salon+Trim/@5.9735278,80.426647,1099m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3ae115468ceaa05d:0x59be395b24eeca16!8m2!3d5.9735278!4d80.4292273!16s%2Fg%2F11v7b6jp7r";
      window.open(googleReviewUrl, '_blank', 'noopener,noreferrer');
      toast.success('Opening Google Maps... ⭐', { duration: 5000 });
    } else {
      toast.success('Thank you! Review published on website ⭐', { duration: 5000 });
    }

    // Reset form
    setGmail('');
    setAuthorName('');
    setReviewText('');
  };

  return (
    <section className="testimonials section-dark" id="reviews" ref={ref}>
      <div className="testimonials__top-line" />

      <div className="container">
        <motion.div
          className="testimonials__header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Client Love</p>
          <h2 className="section-title"><span>Reviews</span></h2>
          <div className="google-badge-bar">
            <span className="google-g-icon">G</span>
            <span><strong>5.0 ★★★★★</strong> rating on Google Business</span>
            <button
              type="button"
              className="google-review-btn share-exp-btn"
              onClick={() => {
                const el = document.getElementById('reviews-form');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                } else {
                  setIsModalOpen(true);
                }
              }}
            >
              Share Your Experience ✦
            </button>
          </div>
        </motion.div>

        {/* If free Trustindex or Elfsight widget ID is configured in .env */}
        {TRUSTINDEX_WIDGET_ID ? (
          <div className="trustindex-widget-container" ref={trustindexContainerRef} id="trustindex-widget" />
        ) : ELFSIGHT_WIDGET_ID ? (
          <div className="elfsight-widget-container">
            <div className={`elfsight-app-${ELFSIGHT_WIDGET_ID}`} data-elfsight-app-lazy />
          </div>
        ) : (
          /* Native Interactive Review Slider */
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
                  <StarRating rating={reviewList[current].rating} />
                  <p className="testimonials__text">{reviewList[current].text}</p>
                  <div className="testimonials__author">
                    <div className="testimonials__avatar">
                      {reviewList[current].avatar}
                    </div>
                    <div>
                      <p className="testimonials__name">{reviewList[current].name}</p>
                      <p className="testimonials__role">{reviewList[current].role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="testimonials__nav">
                <button className="testimonials__nav-btn" onClick={prev} aria-label="Previous">←</button>
                <div className="testimonials__dots">
                  {reviewList.map((_, i) => (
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
              {reviewList.filter((_, i) => i !== current).slice(0, 2).map((t, i) => (
                <motion.div
                  key={t.id}
                  className="testimonials__side-card glass-card"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setCurrent(reviewList.indexOf(t))}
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
        )}
      </div>

      {/* Share Your Experience Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="review-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              className="review-modal-card glass-card"
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 30, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="review-modal-close"
                onClick={() => setIsModalOpen(false)}
              >
                <FiX />
              </button>

              <div className="review-modal-header">
                <h3>Share Your <span>Experience</span></h3>
                <p>Post your review to Salon Trim on Google Maps</p>
              </div>

              <form onSubmit={handleSubmitReview} className="review-modal-form">
                <div className="review-form-field">
                  <label htmlFor="gmail-input">Google Gmail Address *</label>
                  <input
                    id="gmail-input"
                    type="email"
                    value={gmail}
                    onChange={(e) => {
                      setGmail(e.target.value);
                      if (gmailError) setGmailError('');
                    }}
                    placeholder="yourname@gmail.com"
                    required
                  />
                  {gmailError && <span className="review-field-error">{gmailError}</span>}
                </div>

                <div className="review-form-field">
                  <label htmlFor="author-name">Your Full Name *</label>
                  <input
                    id="author-name"
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="e.g. Kasun Fernando"
                    required
                  />
                </div>

                <div className="review-form-field">
                  <label>Star Rating *</label>
                  <div className="star-picker">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        className={`star-pick-btn ${star <= userRating ? 'active' : ''}`}
                        onClick={() => setUserRating(star)}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                <div className="review-form-field">
                  <label htmlFor="review-text">Your Review *</label>
                  <textarea
                    id="review-text"
                    rows={4}
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Write about your haircut, fade, beard trim, or atmosphere..."
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary review-submit-btn">
                  Publish & Post on Google Maps ↗
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Testimonials;
