import axios from 'axios';

const API_BASE_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 20000,
});

export const getStoredToken = () => localStorage.getItem('treatmate_token');
export const setStoredToken = (token) => {
  if (token) localStorage.setItem('treatmate_token', token);
  else localStorage.removeItem('treatmate_token');
};

export const getGuestToken = (groupId) => {
  if (!groupId) return null;
  try {
    const map = JSON.parse(localStorage.getItem('treatmate_guest_tokens') || '{}');
    return map[groupId] || null;
  } catch {
    return null;
  }
};

export const setGuestToken = (groupId, token) => {
  if (!groupId || !token) return;
  try {
    const map = JSON.parse(localStorage.getItem('treatmate_guest_tokens') || '{}');
    map[groupId] = token;
    localStorage.setItem('treatmate_guest_tokens', JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
};

export const getGuestTokenByInvite = (inviteCode) => {
  if (!inviteCode) return null;
  try {
    const map = JSON.parse(localStorage.getItem('treatmate_invite_tokens') || '{}');
    return map[inviteCode.toUpperCase()] || null;
  } catch {
    return null;
  }
};

export const setGuestTokenByInvite = (inviteCode, token) => {
  if (!inviteCode || !token) return;
  try {
    const map = JSON.parse(localStorage.getItem('treatmate_invite_tokens') || '{}');
    map[inviteCode.toUpperCase()] = token;
    localStorage.setItem('treatmate_invite_tokens', JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
};

api.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      (error.code === 'ECONNABORTED'
        ? 'Request timed out. Please try again.'
        : 'Unable to reach the server. Please check your connection.');
    return Promise.reject(new Error(message));
  }
);

export const withGuestHeader = (groupId, inviteCode) => {
  const token = getGuestToken(groupId) || (inviteCode ? getGuestTokenByInvite(inviteCode) : null);
  return token ? { headers: { 'X-Guest-Token': token } } : {};
};

export default api;
