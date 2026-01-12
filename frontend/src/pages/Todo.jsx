import React, { useEffect, useState } from "react";
import { getTasks, createTask, deleteTask } from "../api/api";

const Todo = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await getTasks(); // ✅ axios returns data
      setTasks(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    fetchTasks();
  }, []);

  const add = async () => {
    if (!title.trim()) return;
    await createTask(title);
    setTitle("");
    fetchTasks();
  };

  const remove = async (id) => {
    await deleteTask(id);
    fetchTasks();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center pt-10">
      <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6">
        {/* Header */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          📝 My Tasks
        </h2>

        {/* Add Task */}
        <div className="flex gap-2 mb-6">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter a new task..."
            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            onClick={add}
            className="bg-indigo-600 text-white px-4 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Add
          </button>
        </div>

        {/* Task List */}
        {loading ? (
          <p className="text-center text-gray-500">Loading tasks...</p>
        ) : (
          <ul className="space-y-3">
            {tasks.length === 0 && (
              <p className="text-center text-gray-400">
                No tasks yet. Add one!
              </p>
            )}

            {tasks.map((t) => (
              <li
                key={t._id}
                className="flex items-center justify-between bg-gray-50 px-4 py-2 rounded-lg shadow-sm"
              >
                <span className="text-gray-700">{t.title}</span>
                <button
                  onClick={() => remove(t._id)}
                  className="text-red-500 hover:text-red-700 transition"
                >
                  ❌
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Todo;
