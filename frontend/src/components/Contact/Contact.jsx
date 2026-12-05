import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Instagram,
  Mail,
  Phone,
  Send,
  Youtube,
} from 'lucide-react';
import { portfolioApi } from '../../services/api';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

export default function Contact({ artist }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);
  const [confirmation, setConfirmation] = useState(null);

  const validateClient = () => {
    const errors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      errors.name = 'Please enter at least 2 characters for your name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      errors.message = 'Please share a message of at least 10 characters.';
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
    try {
      const response = await portfolioApi.submitContact(form);
      setConfirmation(response.confirmationMessage || 'Your message has been sent.');
      setForm(INITIAL_FORM);
      setFieldErrors({});
    } catch (err) {
      const data = err.response?.data;
      if (data?.fieldErrors) {
        setFieldErrors(data.fieldErrors);
      }
      setServerError(data?.message || 'Unable to send message. Please try again shortly.');
    } finally {
      setSubmitting(false);
    }
  };

  const socials = [
    {
      label: 'Instagram',
      handle: '@arichardsornarajkeys',
      url: artist?.instagramUrl || 'https://www.instagram.com/arichardsornarajkeys/',
      icon: Instagram,
    },
    {
      label: 'YouTube',
      handle: '@a.richard6344',
      url: artist?.youtubeUrl || 'https://www.youtube.com/@a.richard6344',
      icon: Youtube,
    },
  ];

  return (
    <section
      id="contact"
      className="section section--charcoal contact"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">Connect Directly</span>
          <h2 id="contact-heading" className="section-title">
            LET&apos;S CREATE SOMETHING BEAUTIFUL
          </h2>
          <p className="section-subtitle">
            Reach out to {artist?.name || 'Richard Sornaraj A'} via email, phone, Instagram, or the
            inquiry form below. Ready to start learning?{' '}
            <Link to="/book-class" className="contact__inline-link">
              Book your free 20-minute demo class
            </Link>
            .
          </p>
        </motion.div>

        <div className="contact__grid">
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
          >
            <div className="contact__card">
              <span className="contact__label">Contact &amp; Email</span>
              <div className="contact__items">
                <a
                  href={`mailto:${artist?.email || 'leemarose.victor@gmail.com'}`}
                  className="contact__row"
                >
                  <Mail size={18} aria-hidden="true" />
                  <div>
                    <span className="contact__key">Email</span>
                    <span className="contact__value">
                      {artist?.email || 'leemarose.victor@gmail.com'}
                    </span>
                  </div>
                </a>

                <a href="tel:9566239077" className="contact__row">
                  <Phone size={18} aria-hidden="true" />
                  <div>
                    <span className="contact__key">Phone / WhatsApp</span>
                    <span className="contact__value">9566239077</span>
                  </div>
                </a>
              </div>
            </div>

            <div className="contact__card">
              <span className="contact__label">Instagram &amp; Social Media</span>
              <div className="contact__socials">
                {socials.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact__social-row"
                    >
                      <div className="contact__social-left">
                        <Icon size={18} aria-hidden="true" />
                        <div>
                          <span className="contact__key">{item.label}</span>
                          <span className="contact__value">{item.handle}</span>
                        </div>
                      </div>
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.form
            className="contact__form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <div className="contact__row-2">
              <div className="contact__field">
                <label htmlFor="contact-name" className="contact__field-label">
                  Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className={`contact__input ${fieldErrors.name ? 'contact__input--error' : ''}`}
                  required
                />
                {fieldErrors.name && <span className="contact__error">{fieldErrors.name}</span>}
              </div>

              <div className="contact__field">
                <label htmlFor="contact-email" className="contact__field-label">
                  Email *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={`contact__input ${fieldErrors.email ? 'contact__input--error' : ''}`}
                  required
                />
                {fieldErrors.email && <span className="contact__error">{fieldErrors.email}</span>}
              </div>
            </div>

            <div className="contact__field">
              <label htmlFor="contact-phone" className="contact__field-label">
                Phone / WhatsApp (Optional)
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="Your contact number"
                className="contact__input"
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message" className="contact__field-label">
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Share your collaboration, music inquiry, or message..."
                className={`contact__input contact__textarea ${fieldErrors.message ? 'contact__input--error' : ''
                  }`}
                required
              />
              {fieldErrors.message && (
                <span className="contact__error">{fieldErrors.message}</span>
              )}
            </div>

            {serverError && (
              <div className="contact__alert contact__alert--error" role="alert">
                {serverError}
              </div>
            )}

            {confirmation && (
              <div className="contact__alert contact__alert--success" role="status">
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>{confirmation}</span>
              </div>
            )}

            <button type="submit" className="btn btn--gold" disabled={submitting}>
              <Send size={15} aria-hidden="true" />
              {submitting ? 'SENDING...' : 'SEND MESSAGE'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
