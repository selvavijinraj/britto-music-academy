import { useEffect, useState, useCallback } from 'react';
import { portfolioApi } from '../services/api';

const FALLBACK_ARTIST = {
  name: 'Richard Sornaraj A',
  tagline: 'MUSICIAN | COMPOSER | PERFORMER',
  biography:
    'Richard Sornaraj A is a keyboardist, musician, composer, and performer with 15 years of keyboard playing experience. Alongside performing and composing, he conducts dedicated keyboard classes - offered both online and offline - and welcomes new learners with a free 20-minute demo session.',
  musicalJourney:
    'Started at 3rd standard music\nFinished 8 grades at keyboard from Trinity College London with Distinction',
  musicalInfluences:
    'Christian Liturgical Music, Western Music, Contemporary Christian Music',
  achievements:
    'Played 1000+ masses\nGuided College Choir\nOrganized festivals\nMusic performance\nInstrumental performance',
  profileImage: '/images/artist.jpeg',
  email: 'leemarose.victor@gmail.com',
  instagramUrl: 'https://www.instagram.com/arichardsornarajkeys/',
  youtubeUrl: 'https://www.youtube.com/@a.richard6344',
};

const RETRYABLE_STATUSES = new Set([502, 503, 504]);

export function usePortfolioData() {
  const [artist, setArtist] = useState(FALLBACK_ARTIST);
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);

    const fetchWithColdStartRetry = async (attemptsLeft = 2) => {
      try {
        return await Promise.all([
          portfolioApi.getArtist(),
          portfolioApi.getFeedback(),
        ]);
      } catch (err) {
        const status = err.response?.status;
        const shouldRetry =
          attemptsLeft > 1 && (!err.response || RETRYABLE_STATUSES.has(status));
        if (!shouldRetry) throw err;
        await new Promise((resolve) => setTimeout(resolve, 2500));
        return fetchWithColdStartRetry(attemptsLeft - 1);
      }
    };

    try {
      const [artistRes, feedbackRes] = await fetchWithColdStartRetry(2);
      if (artistRes) setArtist(artistRes);
      setFeedbacks(Array.isArray(feedbackRes) ? feedbackRes : []);
    } catch (err) {
      const message =
        err.response?.data?.message ||
        'Unable to reach the live studio server right now. Please try again in a few seconds.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const appendFeedback = useCallback((created) => {
    setFeedbacks((prev) => [created, ...prev]);
  }, []);

  return { artist, feedbacks, loading, error, reload: loadAll, appendFeedback };
}
