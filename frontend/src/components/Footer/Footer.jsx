import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import './Footer.css';

export default function Footer({ artist }) {
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSectionLink = (e, id) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate(id === 'home' ? '/' : `/#${id}`);
      return;
    }
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const links = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'feedback', label: 'Feedback' },
    { id: 'contact', label: 'Contact' },
  ];

  const socials = [
    {
      label: 'Instagram',
      url: artist?.instagramUrl || 'https://www.instagram.com/arichardsornarajkeys/',
    },
    {
      label: 'YouTube',
      url: artist?.youtubeUrl || 'https://www.youtube.com/@a.richard6344',
    },
  ];

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="footer__brand-row">
            <img
              src="/images/britto-logo.jpg"
              alt="Britto Music Academy logo"
              className="footer__logo"
            />
            <span className="footer__name">Britto Music Academy</span>
          </div>
          <p className="footer__copy">
            &copy; {new Date().getFullYear()} Britto Music Academy. All rights reserved.
          </p>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          {links.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              onClick={(e) => handleSectionLink(e, item.id)}
              className="footer__link"
            >
              {item.label}
            </a>
          ))}
          <Link to="/book-class" className="footer__link">
            Book Class
          </Link>
        </nav>

        <div className="footer__right">
          <div className="footer__socials">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__link"
              >
                {s.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            className="footer__top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <ArrowUp size={16} aria-hidden="true" />
            <span>TOP</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
