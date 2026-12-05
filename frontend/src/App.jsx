import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import BookClassPage from './pages/BookClassPage';
import AllFeedbackPage from './pages/AllFeedbackPage';
import { usePortfolioData } from './hooks/usePortfolioData';

export default function App() {
  const { artist, feedbacks, loading, error, appendFeedback } = usePortfolioData();

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              artist={artist}
              feedbacks={feedbacks}
              loading={loading}
              error={error}
              onFeedbackCreated={appendFeedback}
            />
          }
        />
        <Route path="/book-class" element={<BookClassPage artist={artist} />} />
        <Route
          path="/feedback"
          element={
            <AllFeedbackPage
              artist={artist}
              feedbacks={feedbacks}
              loading={loading}
              error={error}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
