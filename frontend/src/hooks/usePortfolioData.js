import { useEffect, useState, useCallback } from 'react';
import { portfolioApi } from '../services/api';

export function usePortfolioData() {
  const [artist, setArtist] = useState(null);
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [artistRes, feedbackRes] = await Promise.all([
        portfolioApi.getArtist(),
        portfolioApi.getFeedback(),
      ]);
      setArtist(artistRes);
      setFeedbacks(Array.isArray(feedbackRes) ? feedbackRes : []);
    } catch (err) {
      const message =
        err.response?.data?.message ||
        'Unable to connect to the portfolio server. Please verify the backend API is running.';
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
