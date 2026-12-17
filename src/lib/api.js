const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000/api";
const TOKEN_KEY = "piyush-portfolio-access-token";
const REFRESH_TOKEN_KEY = "piyush-portfolio-refresh-token";
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export function getAccessToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function clearAccessToken() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

export async function refreshAccessToken() {
  const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
  if (!refreshToken || !SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) return null;

  const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ refresh_token: refreshToken })
  });

  if (!response.ok) {
    clearAccessToken();
    return null;
  }

  const session = await response.json();
  localStorage.setItem(TOKEN_KEY, session.access_token);
  if (session.refresh_token) localStorage.setItem(REFRESH_TOKEN_KEY, session.refresh_token);
  return session.access_token;
}

export async function getValidAccessToken() {
  const token = getAccessToken();
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    if (payload.exp && payload.exp * 1000 > Date.now() + 60_000) return token;
  } catch {
    // Let the refresh attempt below recover malformed or old tokens.
  }

  return refreshAccessToken();
}

async function request(path, options = {}, hasRetried = false) {
  const { skipAuth = false, ...fetchOptions } = options;
  const token = skipAuth ? null : await getValidAccessToken();
  const response = await fetch(`${API_BASE}${path}`, {
    ...fetchOptions,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {})
    }
  });

  if (response.status === 401 && !hasRetried && localStorage.getItem(REFRESH_TOKEN_KEY)) {
    await refreshAccessToken();
    return request(path, options, true);
  }

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || "Request failed");
  }

  return response.status === 204 ? null : response.json();
}

export async function loginWithPassword(email, password) {
  const data = await request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password })
  });
  localStorage.setItem(TOKEN_KEY, data.session.access_token);
  localStorage.setItem(REFRESH_TOKEN_KEY, data.session.refresh_token);
  return data.user;
}

export function logout() {
  clearAccessToken();
}

export function fetchContent() {
  return request("/content", { skipAuth: true });
}

export function createDailyUpdate(payload) {
  return request("/content/daily-updates", { method: "POST", body: JSON.stringify(payload) });
}

export function deleteDailyUpdate(id) {
  return request(`/content/daily-updates/${id}`, { method: "DELETE" });
}

export function updateSiteStatus(status) {
  return request("/content/status", { method: "PUT", body: JSON.stringify(status) });
}

export function createPost(payload) {
  return request("/content/posts", { method: "POST", body: JSON.stringify(payload) });
}

export function updatePost(id, payload) {
  return request(`/content/posts/${id}`, { method: "PUT", body: JSON.stringify(payload) });
}

export function deletePost(id) {
  return request(`/content/posts/${id}`, { method: "DELETE" });
}

export function fetchPortfolioSection(section) {
  return request(`/portfolio/${section}`, { skipAuth: true });
}

export function createPortfolioItem(section, payload) {
  return request(`/portfolio/${section}`, { method: "POST", body: JSON.stringify(payload) });
}

export function updatePortfolioItem(section, id, payload) {
  return request(`/portfolio/${section}/${id}`, { method: "PUT", body: JSON.stringify(payload) });
}

export function deletePortfolioItem(section, id) {
  return request(`/portfolio/${section}/${id}`, { method: "DELETE" });
}
