import axiosInstance from "./axiosInstance";

// Register
export const registerUser = async (data) => {
  const res = await axiosInstance.post("/auth/register", data);
  return res.data;
};

// Login
export const loginUser = async (data) => {
  const res = await axiosInstance.post("/auth/login", data);
  return res.data;
};

// Get Tasks
export const getTasks = async () => {
  const res = await axiosInstance.get("/tasks");
  return res.data;
};

// Create Task
export const createTask = async (title) => {
  const res = await axiosInstance.post("/tasks", { title });
  return res.data;
};

// Delete Task
export const deleteTask = async (id) => {
  const res = await axiosInstance.delete(`/tasks/${id}`);
  return res.data;
};
