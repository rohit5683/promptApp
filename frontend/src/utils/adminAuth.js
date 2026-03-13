const ADMIN_AUTH_KEY = 'promptvault_admin_auth';

export function isAdminAuthenticated() {
  return localStorage.getItem(ADMIN_AUTH_KEY) === 'true';
}

export function setAdminAuthenticated(value) {
  localStorage.setItem(ADMIN_AUTH_KEY, value ? 'true' : 'false');
}

export function clearAdminAuthenticated() {
  localStorage.removeItem(ADMIN_AUTH_KEY);
}
