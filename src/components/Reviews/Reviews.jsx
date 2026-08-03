import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { collection, addDoc, getDocs, orderBy, query, serverTimestamp } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import './Reviews.css';

const StarSelector = ({ value, onChange }) => (
  <div className="review-star-selector" role="group" aria-label="Select star rating">
    {[1, 2, 3, 4, 5].map((star) => (
      <button
        key={star}
        type="button"
        className={`review-star-btn ${value >= star ? 'review-star-btn--active' : ''}`}
        onClick={() => onChange(star)}
        aria-label={`${star} star`}
      >
        ★
      </button>
    ))}
  </div>
);

const Reviews = () => {
  const { user, signInWithGoogle, logout } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [firebaseError, setFirebaseError] = useState(false);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const defaultReviews = [
    {
      id: 'default-1',
      name: 'Nalin Bandara',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      rating: 5,
      comment: 'Top tier service! Arjun gave me the cleanest fade I have had in years. Highly recommended luxury salon.',
      createdAt: { toDate: () => new Date('2026-07-28') },
    },
    {
      id: 'default-2',
      name: 'Sanjeewa Gunawardena',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      rating: 5,
      comment: 'The ambience is stunning, black & gold decor is top-notch. Loved the hot towel beard treatment.',
      createdAt: { toDate: () => new Date('2026-07-25') },
    },
  ];

  // Fetch reviews from Firestore
  const fetchReviews = async () => {
    try {
      if (!import.meta.env.VITE_FIREBASE_API_KEY || import.meta.env.VITE_FIREBASE_API_KEY.includes('your_')) {
        setFirebaseError(true);
        setReviews(defaultReviews);
        return;
      }
      const q = query(collection(db, 'reviews'), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      const docs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setReviews(docs.length > 0 ? docs : defaultReviews);
    } catch (err) {
      setFirebaseError(true);
      setReviews(defaultReviews);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleGoogleSignIn = async () => {
    try {
      await signInWithGoogle();
      toast.success('Signed in with Google!');
    } catch (err) {
      toast.error('Sign-in failed.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      toast.error('Please write a review!');
      return;
    }
    setSubmitting(true);
    const newRev = {
      name: user.displayName,
      avatar: user.photoURL,
      email: user.email,
      rating,
      comment,
      createdAt: { toDate: () => new Date() },
    };

    try {
      if (!firebaseError) {
        await addDoc(collection(db, 'reviews'), {
          ...newRev,
          createdAt: serverTimestamp(),
        });
        await fetchReviews();
      } else {
        setReviews((prev) => [{ id: `local-${Date.now()}`, ...newRev }, ...prev]);
      }
      toast.success('Review submitted! Thank you 🙏');
      setComment('');
      setRating(5);
    } catch (err) {
      setReviews((prev) => [{ id: `local-${Date.now()}`, ...newRev }, ...prev]);
      toast.success('Review added (Demo Mode)!');
      setComment('');
      setRating(5);
    } finally {
      setSubmitting(false);
    }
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
            Signed in with Google? Leave a verified review and help others discover the Salon Trim experience.
          </p>
        </motion.div>

        <div className="reviews__layout">
          {/* Submit panel */}
          <motion.div
            className="reviews__submit-panel glass-card"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {firebaseError && (
              <div className="reviews__demo-notice">
                <span>⚙️</span>
                <div>
                  <strong>Firebase not configured</strong>
                  <p>Add your Firebase credentials to <code>.env</code> to enable real reviews.</p>
                </div>
              </div>
            )}

            {!user ? (
              <div className="reviews__signin">
                <div className="reviews__signin-icon">💬</div>
                <h3>Share Your Review</h3>
                <p>Sign in with your Google account to leave a verified review.</p>
                <button className="btn reviews__google-btn" onClick={handleGoogleSignIn} id="google-signin-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Sign in with Google
                </button>
              </div>
            ) : (
              <form className="reviews__form" onSubmit={handleSubmit}>
                <div className="reviews__user-info">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt={user.displayName} className="reviews__user-photo" referrerPolicy="no-referrer" />
                  ) : (
                    <div className="reviews__user-avatar">{user.displayName?.[0]}</div>
                  )}
                  <div>
                    <p className="reviews__user-name">{user.displayName}</p>
                    <p className="reviews__user-email">{user.email}</p>
                  </div>
                  <button type="button" className="reviews__logout" onClick={logout} aria-label="Sign out">
                    Sign out
                  </button>
                </div>

                <div className="reviews__field">
                  <label>Your Rating</label>
                  <StarSelector value={rating} onChange={setRating} />
                </div>

                <div className="reviews__field">
                  <label htmlFor="review-comment">Your Review</label>
                  <textarea
                    id="review-comment"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Tell us about your experience at Salon Trim..."
                    rows={4}
                    required
                    className="reviews__textarea"
                  />
                </div>

                <button type="submit" className="btn btn-primary reviews__submit-btn" disabled={submitting} id="submit-review-btn">
                  {submitting ? 'Submitting...' : 'Submit Review ✦'}
                </button>
              </form>
            )}
          </motion.div>

          {/* Reviews list */}
          <motion.div
            className="reviews__list"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            {loading ? (
              <div className="reviews__loading">
                {[1,2,3].map(i => (
                  <div key={i} className="reviews__skeleton glass-card" />
                ))}
              </div>
            ) : reviews.length === 0 ? (
              <div className="reviews__empty glass-card">
                <span>✨</span>
                <p>Be the first to leave a review!</p>
              </div>
            ) : (
              <AnimatePresence>
                {reviews.map((review, i) => (
                  <motion.div
                    key={review.id}
                    className="reviews__review-card glass-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <div className="reviews__review-header">
                      {review.avatar ? (
                        <img src={review.avatar} alt={review.name} className="reviews__review-avatar" referrerPolicy="no-referrer" />
                      ) : (
                        <div className="reviews__review-avatar-placeholder">{review.name?.[0]}</div>
                      )}
                      <div>
                        <p className="reviews__review-name">{review.name}</p>
                        <div className="stars" style={{ fontSize: '0.85rem' }}>
                          {Array.from({ length: 5 }).map((_, j) => (
                            <span key={j} style={{ color: j < review.rating ? 'var(--gold)' : 'var(--black-elevated)' }}>★</span>
                          ))}
                        </div>
                      </div>
                      <span className="reviews__review-date">
                        {review.createdAt?.toDate?.()?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) || 'Recently'}
                      </span>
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
