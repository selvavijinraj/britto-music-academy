import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Award, CalendarCheck, CheckCircle2, Clock, Laptop, MapPin, Send } from 'lucide-react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import { portfolioApi } from '../services/api';
import './BookClassPage.css';

const INITIAL_FORM = {
  studentName: '',
  studentEmail: '',
  phone: '',
  classMode: 'ONLINE',
  sessionType: 'Free 20-Min Demo',
  syllabus: 'Both (Rockschool & Trinity)',
  preferredSchedule: '',
  message: '',
};

export default function BookClassPage({ artist }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [slowSubmit, setSlowSubmit] = useState(false);
  const [serverError, setServerError] = useState(null);
  const [confirmation, setConfirmation] = useState(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const validateClient = () => {
    const errors = {};
    if (!form.studentName.trim() || form.studentName.trim().length < 2) {
      errors.studentName = 'Please enter at least 2 characters for your name.';
    }
    if (!form.studentEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.studentEmail.trim())) {
      errors.studentEmail = 'Please enter a valid email address.';
    }
    if (!form.phone.trim() || form.phone.trim().length < 7) {
      errors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!['ONLINE', 'OFFLINE'].includes(form.classMode)) {
      errors.classMode = 'Please select Online or Offline mode.';
    }
    if (!form.sessionType.trim()) {
      errors.sessionType = 'Please select a session type.';
    }
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setConfirmation(null);
    setServerError(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    setSlowSubmit(false);
    const slowTimer = setTimeout(() => setSlowSubmit(true), 4000);
    try {
      const response = await portfolioApi.createBooking(form);
      setConfirmation(response);
      setForm(INITIAL_FORM);
      setFieldErrors({});
    } catch (err) {
      const data = err.response?.data;
      if (data?.fieldErrors) {
        setFieldErrors(data.fieldErrors);
      }
      setServerError(data?.message || 'Unable to complete booking. Please try again.');
    } finally {
      clearTimeout(slowTimer);
      setSlowSubmit(false);
      setSubmitting(false);
    }
  };

  return (
    <div className="portfolio-app">
      <Navbar artistName={artist?.name} activeSection="book-class" isScrolled />

      <main className="booking-page">
        <div className="container">
          <Link to="/" className="booking-page__back">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <span className="section-eyebrow">Keyboard Instruction</span>
            <h1 className="section-title">BOOK A KEYBOARD CLASS</h1>
            <p className="section-subtitle">
              Learn with {artist?.name || 'Richard Sornaraj A'} — backed by 15 years of keyboard
              playing experience. Choose between Online or Offline classes and start with a free
              20-minute demo session.
            </p>
          </motion.div>

          <div className="booking-page__grid">
            <motion.aside
              className="booking-page__info"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
            >
              <div className="booking-info-card">
                <div className="booking-info-card__image-wrap">
                  <video
                    src="/videos/keyboard-preview.mp4"
                    poster="/images/britto-logo.jpg"
                    className="booking-info-card__video"
                    autoPlay
                    loop
                    muted
                    playsInline
                    onPlaying={() => setVideoReady(true)}
                    aria-label="Keyboard instruction showcase video"
                  />
                  <img
                    src="/images/britto-logo.jpg"
                    alt="Britto Music Academy"
                    className={`booking-info-card__poster ${
                      videoReady ? 'booking-info-card__poster--hidden' : ''
                    }`}
                  />
                  <img
                    src="/images/britto-logo.jpg"
                    alt="Britto Music Academy"
                    className="booking-info-card__corner-logo"
                  />
                </div>

                <div className="booking-info-card__body">
                  <span className="booking-info-card__eyebrow">Program Highlights</span>
                  <h2 className="booking-info-card__title">Britto Music Academy</h2>

                  <ul className="booking-info-list">
                    <li>
                      <CalendarCheck size={17} aria-hidden="true" />
                      <span>15 Years of Keyboard Playing Experience</span>
                    </li>
                    <li>
                      <Laptop size={17} aria-hidden="true" />
                      <span>Online Live 1-on-1 Sessions</span>
                    </li>
                    <li>
                      <MapPin size={17} aria-hidden="true" />
                      <span>Offline In-Person Studio Classes</span>
                    </li>
                    <li>
                      <Clock size={17} aria-hidden="true" />
                      <span>Free 20-Minute Introductory Demo</span>
                    </li>
                    <li>
                      <Award size={17} aria-hidden="true" />
                      <span>Rockschool &amp; Trinity College London Examinations</span>
                    </li>
                  </ul>

                  <div className="booking-boards">
                    <div className="booking-boards__item">
                      <img
                        src="/images/rockschool-rsl.jpg"
                        alt="Rockschool (RSL)"
                        className="booking-boards__logo booking-boards__logo--rsl"
                      />
                      <span className="booking-boards__label">Rockschool</span>
                    </div>
                    <div className="booking-boards__item">
                      <img
                        src="/images/trinity-london.jpg"
                        alt="Trinity College London"
                        className="booking-boards__logo booking-boards__logo--trinity"
                      />
                    </div>
                  </div>

                  <p className="booking-info-card__note">
                    Classes are taught following Rockschool (RSL) and Trinity College London
                    syllabi, with regular examinations conducted. Once submitted, your booking is
                    recorded and an email notification is dispatched to the artist.
                  </p>
                </div>
              </div>
            </motion.aside>

            <motion.form
              className="booking-form"
              onSubmit={handleSubmit}
              noValidate
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15 }}
            >
              <div className="booking-form__row">
                <div className="booking-form__field">
                  <label htmlFor="booking-name" className="booking-form__label">
                    Student Name *
                  </label>
                  <input
                    id="booking-name"
                    name="studentName"
                    type="text"
                    value={form.studentName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`booking-form__input ${
                      fieldErrors.studentName ? 'booking-form__input--error' : ''
                    }`}
                    required
                  />
                  {fieldErrors.studentName && (
                    <span className="booking-form__error">{fieldErrors.studentName}</span>
                  )}
                </div>

                <div className="booking-form__field">
                  <label htmlFor="booking-email" className="booking-form__label">
                    Email Address *
                  </label>
                  <input
                    id="booking-email"
                    name="studentEmail"
                    type="email"
                    value={form.studentEmail}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`booking-form__input ${
                      fieldErrors.studentEmail ? 'booking-form__input--error' : ''
                    }`}
                    required
                  />
                  {fieldErrors.studentEmail && (
                    <span className="booking-form__error">{fieldErrors.studentEmail}</span>
                  )}
                </div>
              </div>

              <div className="booking-form__row">
                <div className="booking-form__field">
                  <label htmlFor="booking-phone" className="booking-form__label">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className={`booking-form__input ${
                      fieldErrors.phone ? 'booking-form__input--error' : ''
                    }`}
                    required
                  />
                  {fieldErrors.phone && (
                    <span className="booking-form__error">{fieldErrors.phone}</span>
                  )}
                </div>

                <div className="booking-form__field">
                  <label htmlFor="booking-mode" className="booking-form__label">
                    Class Mode *
                  </label>
                  <select
                    id="booking-mode"
                    name="classMode"
                    value={form.classMode}
                    onChange={handleChange}
                    className={`booking-form__input booking-form__select ${
                      fieldErrors.classMode ? 'booking-form__input--error' : ''
                    }`}
                    required
                  >
                    <option value="ONLINE">Online (Live Video Class)</option>
                    <option value="OFFLINE">Offline (In-Person Class)</option>
                  </select>
                  {fieldErrors.classMode && (
                    <span className="booking-form__error">{fieldErrors.classMode}</span>
                  )}
                </div>
              </div>

              <div className="booking-form__row">
                <div className="booking-form__field">
                  <label htmlFor="booking-session" className="booking-form__label">
                    Session Type *
                  </label>
                  <select
                    id="booking-session"
                    name="sessionType"
                    value={form.sessionType}
                    onChange={handleChange}
                    className={`booking-form__input booking-form__select ${
                      fieldErrors.sessionType ? 'booking-form__input--error' : ''
                    }`}
                    required
                  >
                    <option value="Free 20-Min Demo">Free 20-Min Demo</option>
                    <option value="Regular Keyboard Class">Regular Keyboard Class</option>
                  </select>
                  {fieldErrors.sessionType && (
                    <span className="booking-form__error">{fieldErrors.sessionType}</span>
                  )}
                </div>

                <div className="booking-form__field">
                  <label htmlFor="booking-schedule" className="booking-form__label">
                    Preferred Day &amp; Time
                  </label>
                  <input
                    id="booking-schedule"
                    name="preferredSchedule"
                    type="text"
                    value={form.preferredSchedule}
                    onChange={handleChange}
                    placeholder="e.g. Weekdays 6:00 PM / Saturday Morning"
                    className="booking-form__input"
                  />
                </div>
              </div>

              <div className="booking-form__field">
                <label htmlFor="booking-syllabus" className="booking-form__label">
                  Syllabus / Examination Board *
                </label>
                <select
                  id="booking-syllabus"
                  name="syllabus"
                  value={form.syllabus}
                  onChange={handleChange}
                  className="booking-form__input booking-form__select"
                  required
                >
                  <option value="Both (Rockschool & Trinity)">
                    Both (Rockschool &amp; Trinity College London)
                  </option>
                  <option value="Rockschool (RSL)">Rockschool (RSL)</option>
                  <option value="Trinity College London">Trinity College London</option>
                  <option value="General / Hobby Learning">
                    General / Hobby Learning (Non-Examination)
                  </option>
                </select>
              </div>

              <div className="booking-form__field">
                <label htmlFor="booking-message" className="booking-form__label">
                  Musical Background &amp; Goals
                </label>
                <textarea
                  id="booking-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share your experience level (beginner, intermediate, advanced) and what you would like to learn..."
                  className="booking-form__input booking-form__textarea"
                />
              </div>

              {serverError && (
                <div className="booking-alert booking-alert--error" role="alert">
                  {serverError}
                </div>
              )}

              {confirmation && (
                <div className="booking-alert booking-alert--success" role="status">
                  <CheckCircle2 size={20} aria-hidden="true" />
                  <div>
                    <strong>Booking Submitted (#{confirmation.id})</strong>
                    <p>{confirmation.confirmationMessage}</p>
                  </div>
                </div>
              )}

              <button type="submit" className="btn btn--gold" disabled={submitting}>
                <Send size={15} aria-hidden="true" />
                {submitting ? 'BOOKING...' : 'CONFIRM CLASS BOOKING'}
              </button>

              {slowSubmit && (
                <p className="booking-info-card__note">
                  Waking up the booking server — please hold on for a few seconds...
                </p>
              )}
            </motion.form>
          </div>
        </div>
      </main>

      <Footer artist={artist} />
    </div>
  );
}
