const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
async function request(path) {
  const response = await fetch(`${API}${path}`);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'API request failed');
  return data;
}
export const getOverview = () => request('/analytics/overview');
export const getProducts = (params = {}) => request(`/products?${new URLSearchParams(params)}`);
export const getCategories = () => request('/products/categories');
export const getRecentEvents = () => request('/analytics/events/recent?limit=8');
export const runSession = id => request(`/sessions/${id}`);
export const getHealth = () => request('/health');
