import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import StudentFeedback from '../components/StudentFeedback/StudentFeedback';
import Contact from '../components/Contact/Contact';
import Footer from '../components/Footer/Footer';
import { useActiveSection } from '../hooks/useActiveSection';

const SECTION_IDS = ['home', 'about', 'feedback', 'contact'];

export default function HomePage({ artist, feedbacks, loading, error, onFeedbackCreated }) {
  const { activeId, isScrolled } = useActiveSection(SECTION_IDS);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);
    }
  }, [location.hash]);

  return (
    <div className="portfolio-app">
      <Navbar
        artistName={artist?.name}
        activeSection={activeId}
        isScrolled={isScrolled}
      />
      <main>
        <Hero tagline={artist?.tagline} />
        <About artist={artist} loading={loading} error={error} />
        <StudentFeedback
          feedbacks={feedbacks}
          loading={loading}
          error={error}
          onFeedbackCreated={onFeedbackCreated}
        />
        <Contact artist={artist} />
      </main>
      <Footer artist={artist} />
    </div>
  );
}
