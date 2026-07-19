const API_BASE = 'http://localhost:5000/api';

export const getToken = () => localStorage.getItem('token');

export const authFetch = async (url, options = {}) => {
  const token = getToken();
  const headers = {
    ...options.headers,
    Authorization: token ? `Bearer ${token}` : '',
  };
  return fetch(url, { ...options, headers });
};

export default API_BASE;