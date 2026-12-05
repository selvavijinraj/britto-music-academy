import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './About.css';

export default function About({ artist, loading, error }) {
  const chapters = [
    {
      label: 'Artist Introduction',
      body: artist?.biography,
    },
    {
      label: 'Musical Journey',
      body: artist?.musicalJourney,
    },
    {
      label: 'Selected Achievements',
      body: artist?.achievements,
    },
  ].filter((item) => Boolean(item.body));

  return (
    <section id="about" className="section section--charcoal about" aria-labelledby="about-heading">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">Biography</span>
          <h2 id="about-heading" className="section-title">
            THE ARTIST BEHIND THE MUSIC
          </h2>
          {artist?.name && (
            <p className="section-subtitle">
              {artist.name} — {artist.tagline}
            </p>
          )}
        </motion.div>

        {loading && (
          <div className="about__skeleton" aria-busy="true" aria-label="Loading artist biography">
            <div className="skeleton-line" style={{ width: '65%' }} />
            <div className="skeleton-line" style={{ width: '90%' }} />
            <div className="skeleton-line" style={{ width: '80%' }} />
          </div>
        )}

        {!loading && error && (
          <div className="state-box state-box--error" role="alert">
            {error}
          </div>
        )}

        {!loading && !error && artist && (
          <div className="about__layout">
            <motion.figure
              className="about__portrait"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75 }}
            >
              <div className="about__frame">
                <img
                  src={artist.profileImage || '/images/artist.jpeg'}
                  alt={`${artist.name} performing at the piano`}
                  loading="lazy"
                  className="about__image"
                />
              </div>
              {artist.musicalInfluences && (
                <figcaption className="about__influences">
                  <span className="about__influences-label">Musical Influences</span>
                  <p>{artist.musicalInfluences}</p>
                </figcaption>
              )}
            </motion.figure>

            <div className="about__editorial">
              <motion.div
                className="about__highlights"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
              >
                <div className="about__highlight">
                  <span className="about__highlight-value">15 Years</span>
                  <span className="about__highlight-label">Keyboard Playing Experience</span>
                </div>
                <div className="about__highlight">
                  <span className="about__highlight-value">Online &amp; Offline</span>
                  <span className="about__highlight-label">Keyboard Classes Conducted</span>
                </div>
                <div className="about__highlight">
                  <span className="about__highlight-value">Free 20 Mins</span>
                  <span className="about__highlight-label">Introductory Demo Session</span>
                </div>
              </motion.div>

              {chapters.map((chapter, index) => {
                const lines = chapter.body
                  .split('\n')
                  .map((line) => line.replace(/^[•\-]\s*/, '').trim())
                  .filter(Boolean);
                const isList = lines.length > 1;

                return (
                  <motion.article
                    key={chapter.label}
                    className="about__chapter"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.6, delay: index * 0.06 }}
                  >
                    <h3 className="about__chapter-title">{chapter.label}</h3>
                    {isList ? (
                      <ul className="about__chapter-list">
                        {lines.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="about__chapter-body">{chapter.body}</p>
                    )}
                  </motion.article>
                );
              })}

              <div className="about__cta-row">
                <Link to="/book-class" className="btn btn--gold">
                  BOOK A FREE 20-MIN DEMO
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
