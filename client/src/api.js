const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export function getStoredAuth() {
  const value = localStorage.getItem('school-auth');
  return value ? JSON.parse(value) : null;
}

export function setStoredAuth(auth) {
  localStorage.setItem('school-auth', JSON.stringify(auth));
}

export function clearStoredAuth() {
  localStorage.removeItem('school-auth');
}

export async function apiRequest(path, options = {}) {
  const auth = getStoredAuth();
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(auth?.token ? { Authorization: `Bearer ${auth.token}` } : {}),
      ...options.headers
    }
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401) {
      clearStoredAuth();
      window.dispatchEvent(new CustomEvent('school-auth-expired'));
    }

    throw new Error(data.message || 'Request failed');
  }

  return data;
}
