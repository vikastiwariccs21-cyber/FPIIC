// API base configuration used by frontend modules
export const API_BASE = 'http://localhost:8000';

export function getAuthHeader(){
  const token = localStorage.getItem('access_token');
  return token ? { 'Authorization': `Bearer ${token}` } : {};
}
