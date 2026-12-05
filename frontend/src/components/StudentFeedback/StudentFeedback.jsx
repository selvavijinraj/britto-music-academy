import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageSquarePlus, Quote, Send, Star } from 'lucide-react';
import { portfolioApi } from '../../services/api';
import './StudentFeedback.css';

const INITIAL_FEEDBACK = {
  studentName: '',
  classMode: 'ONLINE',
  rating: 5,
  feedbackText: '',
};

export function FeedbackCard({ item }) {
  return (
    <article className="feedback-card">
      <div className="feedback-card__top">
        <div className="feedback-card__stars" aria-label={`${item.rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={13}
              className={
                i < item.rating ? 'feedback-card__star--filled' : 'feedback-card__star'
              }
              fill={i < item.rating ? 'currentColor' : 'none'}
            />
          ))}
        </div>
        <span className="feedback-card__mode">
          {item.classMode === 'ONLINE' ? 'Online Class' : 'Offline Class'}
        </span>
      </div>

      <Quote size={18} className="feedback-card__quote-icon" aria-hidden="true" />
      <p className="feedback-card__text">{item.feedbackText}</p>

      <footer className="feedback-card__footer">
        <strong className="feedback-card__author">{item.studentName}</strong>
        {item.isPlaceholder && (
          <span className="placeholder-pill">Sample Placeholder</span>
        )}
      </footer>
    </article>
  );
}

export default function StudentFeedback({ feedbacks, loading, error, onFeedbackCreated }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(INITIAL_FEEDBACK);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(null);

  const marqueeHalf = useMemo(() => {
    if (!feedbacks.length) return [];
    const repeatCount = Math.max(1, Math.ceil(5 / feedbacks.length));
    const list = [];
    for (let r = 0; r < repeatCount; r += 1) {
      feedbacks.forEach((item) => {
        list.push({ ...item, _copyKey: `${r}-${item.id}` });
      });
    }
    return list;
  }, [feedbacks]);

  const marqueeDuration = `${Math.max(28, marqueeHalf.length * 6.5)}s`;

  const validateClient = () => {
    const errors = {};
    if (!form.studentName.trim() || form.studentName.trim().length < 2) {
      errors.studentName = 'Please enter at least 2 characters for your name.';
    }
    if (!form.feedbackText.trim() || form.feedbackText.trim().length < 10) {
      errors.feedbackText = 'Please write at least 10 characters of feedback.';
    }
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'rating' ? Number(value) : value,
    }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(null);

    const errors = validateClient();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const created = await portfolioApi.submitFeedback(form);
      onFeedbackCreated?.(created);
      setForm(INITIAL_FEEDBACK);
      setFieldErrors({});
      setSubmitSuccess('Thank you! Your feedback has been published.');
    } catch (err) {
      const data = err.response?.data;
      if (data?.fieldErrors) {
        setFieldErrors(data.fieldErrors);
      }
      setSubmitError(data?.message || 'Unable to submit feedback right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="feedback" className="section feedback" aria-labelledby="feedback-heading">
      <div className="container">
        <div className="feedback__header-row">
          <motion.div
            className="section-header feedback__header"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-eyebrow">Student Testimonials</span>
            <h2 id="feedback-heading" className="section-title">
              FEEDBACK FROM STUDENTS
            </h2>
            <p className="section-subtitle">
              Reflections from online and offline keyboard students learning with Richard Sornaraj
              A.
            </p>
          </motion.div>

          <button
            type="button"
            className="btn btn--outline feedback__toggle-btn"
            onClick={() => {
              setShowForm((prev) => !prev);
              setSubmitSuccess(null);
              setSubmitError(null);
            }}
          >
            <MessageSquarePlus size={16} aria-hidden="true" />
            {showForm ? 'CLOSE FORM' : 'SHARE FEEDBACK'}
          </button>
        </div>

        {showForm && (
          <motion.form
            className="feedback-form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="feedback-form__row">
              <div className="feedback-form__field">
                <label htmlFor="fb-name" className="feedback-form__label">
                  Student Name *
                </label>
                <input
                  id="fb-name"
                  name="studentName"
                  type="text"
                  value={form.studentName}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={`feedback-form__input ${
                    fieldErrors.studentName ? 'feedback-form__input--error' : ''
                  }`}
                />
                {fieldErrors.studentName && (
                  <span className="feedback-form__error">{fieldErrors.studentName}</span>
                )}
              </div>

              <div className="feedback-form__field">
                <label htmlFor="fb-mode" className="feedback-form__label">
                  Class Mode *
                </label>
                <select
                  id="fb-mode"
                  name="classMode"
                  value={form.classMode}
                  onChange={handleChange}
                  className="feedback-form__input"
                >
                  <option value="ONLINE">Online Class</option>
                  <option value="OFFLINE">Offline Class</option>
                </select>
              </div>

              <div className="feedback-form__field">
                <label htmlFor="fb-rating" className="feedback-form__label">
                  Rating *
                </label>
                <select
                  id="fb-rating"
                  name="rating"
                  value={form.rating}
                  onChange={handleChange}
                  className="feedback-form__input"
                >
                  <option value={5}>5 Stars — Excellent</option>
                  <option value={4}>4 Stars — Very Good</option>
                  <option value={3}>3 Stars — Good</option>
                  <option value={2}>2 Stars — Fair</option>
                  <option value={1}>1 Star</option>
                </select>
              </div>
            </div>

            <div className="feedback-form__field">
              <label htmlFor="fb-text" className="feedback-form__label">
                Your Feedback *
              </label>
              <textarea
                id="fb-text"
                name="feedbackText"
                rows={3}
                value={form.feedbackText}
                onChange={handleChange}
                placeholder="Share your experience with the keyboard lessons or free 20-min demo..."
                className={`feedback-form__input feedback-form__textarea ${
                  fieldErrors.feedbackText ? 'feedback-form__input--error' : ''
                }`}
              />
              {fieldErrors.feedbackText && (
                <span className="feedback-form__error">{fieldErrors.feedbackText}</span>
              )}
            </div>

            {submitError && (
              <div className="feedback-form__alert feedback-form__alert--error" role="alert">
                {submitError}
              </div>
            )}

            {submitSuccess && (
              <div className="feedback-form__alert feedback-form__alert--success" role="status">
                {submitSuccess}
              </div>
            )}

            <button type="submit" className="btn btn--gold" disabled={submitting}>
              <Send size={15} aria-hidden="true" />
              {submitting ? 'SUBMITTING...' : 'SUBMIT FEEDBACK'}
            </button>
          </motion.form>
        )}

        {loading && (
          <div className="state-box" aria-busy="true">
            Loading student feedback...
          </div>
        )}

        {!loading && error && (
          <div className="state-box state-box--error" role="alert">
            {error}
          </div>
        )}

        {!loading && !error && feedbacks.length === 0 && (
          <div className="state-box">No student feedback added yet.</div>
        )}

        {!loading && !error && feedbacks.length > 0 && (
          <>
            <div className="feedback-marquee" aria-label="Student testimonials carousel">
              <div
                className="feedback-track"
                style={{ '--marquee-duration': marqueeDuration }}
              >
                <div className="feedback-half">
                  {marqueeHalf.map((item) => (
                    <FeedbackCard key={`a-${item._copyKey}`} item={item} />
                  ))}
                </div>
                <div className="feedback-half" aria-hidden="true">
                  {marqueeHalf.map((item) => (
                    <FeedbackCard key={`b-${item._copyKey}`} item={item} />
                  ))}
                </div>
              </div>
            </div>

            <div className="feedback-mobile-list" aria-label="Student testimonials">
              {feedbacks.slice(0, 2).map((item) => (
                <FeedbackCard key={`m-${item.id}`} item={item} />
              ))}
              {feedbacks.length > 2 && (
                <div className="feedback-mobile-actions">
                  <Link to="/feedback" className="btn btn--outline feedback-mobile-see-all">
                    SEE ALL FEEDBACKS ({feedbacks.length})
                  </Link>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
