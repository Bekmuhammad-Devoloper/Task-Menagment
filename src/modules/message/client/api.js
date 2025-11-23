const DEFAULT_API_ROOT = "/api";
const DEV_BACKEND_FALLBACK = "http://localhost:3000/api";
let API_ROOT = DEFAULT_API_ROOT;
try {
  if (typeof window !== "undefined") {
    const port = window.location.port;
    if (
      port === "5500" ||
      (port && port !== "3000" && window.location.hostname === "127.0.0.1")
    ) {
      API_ROOT = DEV_BACKEND_FALLBACK;
    }
  }
} catch (e) {
  API_ROOT = DEFAULT_API_ROOT;
}

export async function request(path, method = "GET", body = null) {
  const headers = { "Content-Type": "application/json" };

  const token = localStorage.getItem("accessToken");
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const opts = {
    method,
    headers,
    credentials: "include",
  };
  if (body) opts.body = JSON.stringify(body);

  try {
    document.dispatchEvent(new CustomEvent("loading:start"));
  } catch (e) {}

  const res = await fetch(API_ROOT + path, opts);
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch (e) {
    data = text;
  }
  if (!res.ok) {
    const err = new Error(data && data.message ? data.message : res.statusText);
    err.status = res.status;
    err.body = data;
    try {
      document.dispatchEvent(new CustomEvent("loading:end"));
    } catch (e) {}
    throw err;
  }
  try {
    document.dispatchEvent(new CustomEvent("loading:end"));
  } catch (e) {}
  return data;
}

export async function login(email, password) {
  const result = await request("/auth/login", "POST", { email, password });
  if (result && result.data && result.data.token) {
    localStorage.setItem("accessToken", result.data.token.accessToken);
    localStorage.setItem("refreshToken", result.data.token.refreshToken);
  }
  return result;
}

export async function logout() {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  return request("/auth/logout", "POST");
}

export async function me() {
  return request("/auth/me", "GET");
}

export async function getMessages() {
  return request("/messages", "GET");
}

export async function createMessage(payload) {
  return request("/messages", "POST", payload);
}

export async function updateMessage(id, payload) {
  return request(`/messages/${id}`, "PUT", payload);
}

export async function deleteMessage(id) {
  return request(`/messages/${id}`, "DELETE");
}
