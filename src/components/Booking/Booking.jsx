import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { FiMapPin, FiPhoneCall, FiClock, FiCalendar } from 'react-icons/fi';
import { SERVICES, TEAM, SALON_ADDRESS, SALON_PHONE, SALON_HOURS, SOCIAL_LINKS } from '../../config/constants';
import './Booking.css';

const Booking = () => {
  const [submitted, setSubmitted] = useState(false);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    // Show warning that online booking is currently unavailable
    toast.error('Online appointment booking is currently unavailable. Please call 0772110102 or WhatsApp us directly to book your session!', {
      duration: 6000,
      icon: '⚠️',
      style: {
        background: '#1c1917',
        color: '#fef08a',
        border: '1px solid #eab308',
        borderRadius: '12px',
        padding: '12px 16px',
        fontSize: '0.9rem',
      },
    });
  };

  const allServices = SERVICES.flatMap((cat) => cat.items.map((s) => s.name));

  return (
    <section className="booking section-dark" id="booking" ref={ref}>
      <div className="booking__top-line" />

      <div className="container">
        <div className="booking__layout">
          {/* Info panel */}
          <motion.div
            className="booking__info"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="section-label">Reservations</p>
            <h2 className="section-title">Book Your <span>Session</span></h2>
            <p className="booking__desc">
              Reserve your seat with one of our master barbers. Call us at <strong>{SALON_PHONE}</strong> for instant confirmation.
            </p>

            <div className="booking__info-items">
              {[
                { Icon: FiMapPin, title: 'Location', desc: SALON_ADDRESS },
                { Icon: FiPhoneCall, title: 'Phone', desc: SALON_PHONE },
                { Icon: FiClock, title: 'Hours', desc: SALON_HOURS.weekdays },
                { Icon: FiCalendar, title: 'Booking', desc: 'Call or WhatsApp 0772110102' },
              ].map(({ Icon, title, desc }, i) => (
                <motion.div
                  key={i}
                  className="booking__info-item"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <span className="booking__info-icon">
                    <Icon style={{ fontSize: '1.2rem', color: 'var(--gold)' }} />
                  </span>
                  <div>
                    <strong>{title}</strong>
                    <p>{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            className="booking__form-wrap glass-card"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {submitted ? (
              <motion.div
                className="booking__success"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring' }}
              >
                <div className="booking__success-icon">✓</div>
                <h3>Booking Received!</h3>
                <p>We'll confirm your appointment shortly.</p>
              </motion.div>
            ) : (
              <form className="booking__form" onSubmit={handleSubmit(onSubmit)} noValidate>
                <h3 className="booking__form-title">Make a Reservation</h3>

                <div className="booking__row">
                  <div className="booking__field">
                    <label htmlFor="booking-name">Full Name *</label>
                    <input
                      id="booking-name"
                      type="text"
                      placeholder="Your full name"
                      {...register('name', { required: 'Name is required' })}
                      className={errors.name ? 'error' : ''}
                    />
                    {errors.name && <span className="booking__error">{errors.name.message}</span>}
                  </div>
                  <div className="booking__field">
                    <label htmlFor="booking-phone">Phone Number *</label>
                    <input
                      id="booking-phone"
                      type="tel"
                      placeholder="+94 7X XXX XXXX"
                      {...register('phone', { required: 'Phone is required' })}
                      className={errors.phone ? 'error' : ''}
                    />
                    {errors.phone && <span className="booking__error">{errors.phone.message}</span>}
                  </div>
                </div>

                <div className="booking__row">
                  <div className="booking__field">
                    <label htmlFor="booking-service">Service *</label>
                    <select
                      id="booking-service"
                      {...register('service', { required: 'Please select a service' })}
                      className={errors.service ? 'error' : ''}
                    >
                      <option value="">Select service</option>
                      {allServices.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    {errors.service && <span className="booking__error">{errors.service.message}</span>}
                  </div>
                  <div className="booking__field">
                    <label htmlFor="booking-barber">Preferred Barber</label>
                    <select id="booking-barber" {...register('barber')}>
                      <option value="">No preference</option>
                      {TEAM.map((t) => (
                        <option key={t.id} value={t.name}>{t.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="booking__row">
                  <div className="booking__field">
                    <label htmlFor="booking-date">Preferred Date *</label>
                    <input
                      id="booking-date"
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      {...register('date', { required: 'Date is required' })}
                      className={errors.date ? 'error' : ''}
                    />
                    {errors.date && <span className="booking__error">{errors.date.message}</span>}
                  </div>
                  <div className="booking__field">
                    <label htmlFor="booking-time">Preferred Time *</label>
                    <select
                      id="booking-time"
                      {...register('time', { required: 'Time is required' })}
                      className={errors.time ? 'error' : ''}
                    >
                      <option value="">Select time</option>
                      {['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM'].map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    {errors.time && <span className="booking__error">{errors.time.message}</span>}
                  </div>
                </div>

                <div className="booking__field">
                  <label htmlFor="booking-notes">Special Requests</label>
                  <textarea
                    id="booking-notes"
                    placeholder="Any special requests or notes..."
                    rows={3}
                    {...register('notes')}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary booking__submit"
                  id="confirm-booking-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Confirming...' : 'Confirm Appointment ✦'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
