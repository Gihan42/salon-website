import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import toast from 'react-hot-toast';
import './Reviews.css';

const StarSelector = () => (
  <div className="review-star-selector" role="group" aria-label="5 Star Rating">
    {[1, 2, 3, 4, 5].map((star) => (
      <button
        key={star}
        type="button"
        className="review-star-btn review-star-btn--active"
        disabled
        aria-label="5 star rating"
      >
        ★
      </button>
    ))}
    <span style={{ fontSize: '0.85rem', color: 'var(--gold)', marginLeft: '8px', fontWeight: 600 }}>5.0 Rating</span>
  </div>
);

const INITIAL_REVIEWS = [
  {
    id: 'default-1',
    name: 'Nalin Bandara',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    comment: 'Top tier service! Arjun gave me the cleanest fade I have had in years. Highly recommended luxury salon.',
    dateStr: 'Jul 28, 2026',
  },
  {
    id: 'default-2',
    name: 'Sanjeewa Gunawardena',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    comment: 'The ambience is stunning, black & gold decor is top-notch. Loved the hot towel beard treatment.',
    dateStr: 'Jul 25, 2026',
  },
];

const Reviews = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  // Form states
  const [gmail, setGmail] = useState('');
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [gmailError, setGmailError] = useState('');

  // Persistent 5-star reviews stored in localStorage (max 4 cards)
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem('salontrim_user_reviews');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.slice(0, 4); // Max 4 latest reviews
        }
      }
    } catch (e) {
      console.error('Failed to parse saved reviews:', e);
    }
    return INITIAL_REVIEWS.slice(0, 4);
  });

  // Keep localStorage updated
  useEffect(() => {
    try {
      localStorage.setItem('salontrim_user_reviews', JSON.stringify(reviews.slice(0, 4)));
    } catch (e) {
      console.error('Failed to save reviews:', e);
    }
  }, [reviews]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate Gmail address
    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/i;
    if (!gmailRegex.test(gmail.trim())) {
      setGmailError('Please enter a valid Google Gmail address ending with @gmail.com');
      return;
    }
    setGmailError('');

    if (!name.trim() || !comment.trim()) {
      toast.error('Please enter your name and review comment.');
      return;
    }

    const todayStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const newRev = {
      id: `review-${Date.now()}`,
      name: name.trim(),
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=c9a84c&color=000`,
      rating: 5, // Always 5 stars
      comment: comment.trim(),
      dateStr: todayStr,
    };

    // Prepend new review and keep max 4 latest 5-star reviews
    const updatedReviews = [newRev, ...reviews].slice(0, 4);
    setReviews(updatedReviews);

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
    setName('');
    setComment('');
  };

  return (
    <section className="reviews" id="reviews" ref={ref}>
      <div className="reviews__orb" />

      <div className="container">
        <motion.div
          className="reviews__header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Live Reviews</p>
          <h2 className="section-title">Share Your <span>Experience</span></h2>
          <p className="section-subtitle">
            Enter your Google Gmail account to share your 5-star review and post it on Salon Trim Google Maps.
          </p>
        </motion.div>

        <div className="reviews__layout">
          {/* Submit panel form */}
          <motion.div
            id="reviews-form"
            className="reviews__submit-panel glass-card"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <form className="reviews__form" onSubmit={handleSubmit}>
              <h3 className="reviews__form-title">Share Your Review</h3>

              <div className="reviews__field">
                <label htmlFor="reviews-gmail">Google Gmail Address *</label>
                <input
                  id="reviews-gmail"
                  type="email"
                  value={gmail}
                  onChange={(e) => {
                    setGmail(e.target.value);
                    if (gmailError) setGmailError('');
                  }}
                  placeholder="yourname@gmail.com"
                  className="reviews__input"
                  required
                />
                {gmailError && <span className="reviews__field-error">{gmailError}</span>}
              </div>

              <div className="reviews__field">
                <label htmlFor="reviews-name">Your Full Name *</label>
                <input
                  id="reviews-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Kasun Fernando"
                  className="reviews__input"
                  required
                />
              </div>

              <div className="reviews__field">
                <label>Rating</label>
                <StarSelector />
              </div>

              <div className="reviews__field">
                <label htmlFor="reviews-comment">Your Review *</label>
                <textarea
                  id="reviews-comment"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tell us about your haircut, fade, beard trim, or atmosphere..."
                  rows={4}
                  required
                  className="reviews__textarea"
                />
              </div>

              <button type="submit" className="btn btn-primary reviews__submit-btn" id="submit-review-btn">
                Publish & Post on Google Maps ↗
              </button>
            </form>
          </motion.div>

          {/* Reviews list (Max 4 Cards) */}
          <motion.div
            className="reviews__list"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            {reviews.length === 0 ? (
              <div className="reviews__empty glass-card">
                <span>⭐</span>
                <p>No reviews yet. Be the first to share your 5-star experience!</p>
              </div>
            ) : (
              <AnimatePresence>
                {reviews.map((review, i) => (
                  <motion.div
                    key={review.id}
                    className="reviews__review-card glass-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <div className="reviews__review-header">
                      <img src={review.avatar} alt={review.name} className="reviews__review-avatar" />
                      <div>
                        <p className="reviews__review-name">{review.name}</p>
                        <div className="stars" style={{ fontSize: '0.85rem' }}>
                          {Array.from({ length: 5 }).map((_, j) => (
                            <span key={j} style={{ color: 'var(--gold)' }}>★</span>
                          ))}
                        </div>
                      </div>
                      <span className="reviews__review-date">{review.dateStr}</span>
                    </div>
                    <p className="reviews__review-comment">{review.comment}</p>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
