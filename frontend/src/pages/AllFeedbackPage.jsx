import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CalendarCheck } from 'lucide-react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import { FeedbackCard } from '../components/StudentFeedback/StudentFeedback';
import './AllFeedbackPage.css';

export default function AllFeedbackPage({ artist, feedbacks, loading, error }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="portfolio-app">
      <Navbar activeSection="feedback" isScrolled />

      <main className="all-feedback-page">
        <div className="container">
          <Link to="/#feedback" className="all-feedback-page__back">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <motion.div
            className="section-header all-feedback-page__header"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-eyebrow">Student Testimonials</span>
            <h1 className="section-title">ALL STUDENT FEEDBACK</h1>
            <p className="section-subtitle">
              Reflections from online and offline keyboard students learning with{' '}
              {artist?.name || 'Richard Sornaraj A'} at Britto Music Academy.
            </p>
          </motion.div>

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
            <div className="all-feedback-grid">
              {feedbacks.map((item) => (
                <FeedbackCard key={item.id} item={item} />
              ))}
            </div>
          )}

          <div className="all-feedback-page__cta">
            <Link to="/book-class" className="btn btn--gold">
              <CalendarCheck size={16} aria-hidden="true" />
              BOOK A FREE 20-MIN DEMO
            </Link>
          </div>
        </div>
      </main>

      <Footer artist={artist} />
    </div>
  );
}
