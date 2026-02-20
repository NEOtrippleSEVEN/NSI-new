import type { User } from '../types/api';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

// Simple auth state management
// In production this would use a proper state manager (Zustand, Redux, etc.)
const state: AuthState = {
  user: null,
  isAuthenticated: false,
};

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((fn) => fn());
}

export function getAuthState(): AuthState {
  return state;
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function login(user: User, accessToken: string, refreshToken: string) {
  state.user = user;
  state.isAuthenticated = true;
  localStorage.setItem('access_token', accessToken);
  localStorage.setItem('refresh_token', refreshToken);
  notify();
}

export function logout() {
  state.user = null;
  state.isAuthenticated = false;
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
  notify();
}

// Check if we have stored tokens on init
export function initAuth() {
  const token = localStorage.getItem('access_token');
  if (token) {
    state.isAuthenticated = true;
    // In production: validate token and fetch user profile
  }
}
