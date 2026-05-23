/**
 * Client environment configuration.
 * All values come from Vite env variables (VITE_*).
 *
 * Development (npm run dev):
 *   - Uses Vite proxy when VITE_API_URL=/api and VITE_SOCKET_URL is unset
 *
 * Production (separate hosts):
 *   - Set VITE_API_URL and VITE_SOCKET_URL to your backend URL at build time
 *
 * Production (single server, SERVE_CLIENT=true):
 *   - Leave VITE_API_URL=/api and VITE_SOCKET_URL unset — uses same origin
 */

const trim = (value) => (typeof value === "string" ? value.trim() : "");

export const getApiBaseUrl = () => {
  const fromEnv = trim(import.meta.env.VITE_API_URL);
  if (fromEnv) return fromEnv;

  if (import.meta.env.DEV) return "/api";

  return `${window.location.origin}/api`;
};

export const getSocketUrl = () => {
  const fromEnv = trim(import.meta.env.VITE_SOCKET_URL);
  if (fromEnv) return fromEnv;

  if (import.meta.env.DEV) return undefined;

  return window.location.origin;
};

export const config = {
  apiBaseUrl: getApiBaseUrl(),
  socketUrl: getSocketUrl(),
  isDev: import.meta.env.DEV,
};
