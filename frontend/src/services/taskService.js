import api from "./api";

export const getCategories = async () => {
  const response = await api.get("/categories");

  return response.data;
};
export const getAllTask = async (filters = {}) => {
  const response = await api.get("/tasks", { params: filters });
  return response.data;
};

export const createTask = async (taskData) => {
  const response = await api.post("tasks", taskData);

  return response.data;
};
export const updateTask = async (id, taskData) => {
  const response = await api.put(`/tasks/${id}`, taskData);

  return response.data;
};
export const deleteTask = async (id) => {
  const response = await api.delete(`/tasks/${id}`);

  return response.data;
};
