import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const SECTION_LINKS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'feedback', label: 'FEEDBACK' },
  { id: 'contact', label: 'CONTACT' },
];

export default function Navbar({ activeSection, isScrolled }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isBookingPage = location.pathname === '/book-class';

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleSectionClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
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

  return (
    <header className={`navbar ${isScrolled || isBookingPage ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="/#home"
          className="navbar__brand"
          onClick={(e) => handleSectionClick(e, 'home')}
          aria-label="Go to Britto Music Academy home"
        >
          <img
            src="/images/britto-logo.jpg"
            alt="Britto Music Academy logo"
            className="navbar__logo"
          />
          <span className="navbar__name">Britto Music Academy</span>
        </a>

        <nav className="navbar__links" aria-label="Primary navigation">
          {SECTION_LINKS.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              onClick={(e) => handleSectionClick(e, item.id)}
              className={`navbar__link ${
                !isBookingPage && activeSection === item.id ? 'navbar__link--active' : ''
              }`}
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/book-class"
            onClick={() => setMenuOpen(false)}
            className={`navbar__link ${isBookingPage ? 'navbar__link--active' : ''}`}
          >
            BOOK CLASS
          </Link>
        </nav>

        <button
          type="button"
          className="navbar__toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div
        id="mobile-nav-drawer"
        className={`navbar__drawer ${menuOpen ? 'navbar__drawer--open' : ''}`}
      >
        <nav className="navbar__drawer-links" aria-label="Mobile navigation">
          {SECTION_LINKS.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              onClick={(e) => handleSectionClick(e, item.id)}
              className={`navbar__drawer-link ${
                !isBookingPage && activeSection === item.id ? 'navbar__drawer-link--active' : ''
              }`}
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/book-class"
            onClick={() => setMenuOpen(false)}
            className={`navbar__drawer-link ${isBookingPage ? 'navbar__drawer-link--active' : ''}`}
          >
            BOOK CLASS
          </Link>
        </nav>
      </div>
    </header>
  );
}
