import Task from "../models/Task.js";

// Create Task API
export const createTask = async (req, res) => {
  const task = await Task.create({
    title: req.body.title,
    user: req.userId,
  });

  res.json(task);
};

// Get Tasks API
export const getTasks = async (req, res) => {
  const tasks = await Task.find({ user: req.userId });
  res.json(tasks);
};

// Delete task API
export const deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
};
