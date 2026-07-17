import axios from 'axios';

// Create custom Axios instance
const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/',
  withCredentials: true, // Crucial for session cookies to be sent and received
});

// Configure Axios to automatically fetch the CSRF token from the cookie
// and attach it as the standard Django CSRF header in write requests
api.defaults.xsrfCookieName = 'csrftoken';
api.defaults.xsrfHeaderName = 'X-CSRFToken';

export default api;
