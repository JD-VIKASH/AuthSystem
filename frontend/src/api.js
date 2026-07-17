import axios from 'axios';

// In production (Vercel), VITE_API_URL is set to the Render backend URL.
// In local development, it defaults to http://127.0.0.1:8000/api/
const BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api/';

// Create custom Axios instance
const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // Essential: sends session cookies and receives Set-Cookie
});

// Configure Axios to read the CSRF token from the cookie Django sets
// and send it back as the X-CSRFToken header on every write request
api.defaults.xsrfCookieName = 'csrftoken';
api.defaults.xsrfHeaderName = 'X-CSRFToken';

export default api;
