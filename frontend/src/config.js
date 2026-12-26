export const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

export const SHORT_BASE_URL =
  import.meta.env.VITE_FRONTEND_URL ||
  (typeof window !== 'undefined' ? window.location.origin : '');

