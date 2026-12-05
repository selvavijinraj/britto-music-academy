import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const portfolioApi = {
  getArtist: async () => {
    const { data } = await apiClient.get('/artist');
    return data;
  },
  updateArtist: async (payload) => {
    const { data } = await apiClient.put('/artist', payload);
    return data;
  },
  getFeedback: async () => {
    const { data } = await apiClient.get('/feedback');
    return data;
  },
  submitFeedback: async (payload) => {
    const { data } = await apiClient.post('/feedback', payload);
    return data;
  },
  createBooking: async (payload) => {
    const { data } = await apiClient.post('/bookings', payload);
    return data;
  },
  submitContact: async (payload) => {
    const { data } = await apiClient.post('/contact', payload);
    return data;
  },
};

export default apiClient;
