import api from "./api";

export const registerUser = (data) => api.post("/api/auth/register", data);
export const loginUser = (data) => api.post("/api/auth/login", data);
export const getProfile = (token) =>
  api.get("/api/auth/profile", { headers: { Authorization: `Bearer ${token}` } });
