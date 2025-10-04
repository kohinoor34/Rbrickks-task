import api from "./api";

export const getTasks = (token) =>
  api.get("/api/tasks", { headers: { Authorization: `Bearer ${token}` } });

export const createTask = (data, token) =>
  api.post("/api/tasks", data, { headers: { Authorization: `Bearer ${token}` } });

export const updateTask = (id, data, token) =>
  api.put(`/api/tasks/${id}`, data, { headers: { Authorization: `Bearer ${token}` } });

export const deleteTask = (id, token) =>
  api.delete(`/api/tasks/${id}`, { headers: { Authorization: `Bearer ${token}` } });
