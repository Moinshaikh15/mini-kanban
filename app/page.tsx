"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import AddTask from "@/components/AddTask";
import TaskCard from "@/components/TaskCard";
import { Task } from "@/types/tasks";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  /**
   * Fetches the tasks from the API
   * @returns void
   * @throws Error if the tasks cannot be fetched
   */
  const fetchTasks = async () => {
    try {
      setLoading(true);

      const res = await api.get<Task[]>("/tasks");

      setTasks(res.data);
    } catch (error) {
      setError("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  /**
   * Adds a task to the API
   * @param title - The title of the task
   * @returns void
   * @throws Error if the task cannot be added
   */
  const addTask = async (title: string) => {
    try {
      const res = await api.post<Task>("/tasks", {
        title,
      });

      setTasks((prev) => [...prev, res.data]);
    } catch (error) {
      console.error(error);
    }
  };

  /**
   * Moves a task to a different status
   * @param id - The id of the task
   * @param status - The new status of the task
   * @returns void
   * @throws Error if the task cannot be moved
   */

  const moveTask = async (id: number, status: "todo" | "done") => {
    try {
      const res = await api.put<Task>(`/tasks/${id}`, {
        status,
      });

      setTasks((prev) =>
        prev.map((task) => (task.id === id ? res.data : task)),
      );
    } catch (error) {
      console.error(error);
    }
  };

  /**
   * Deletes a task
   * @param id - The id of the task
   * @returns void
   * @throws Error if the task cannot be deleted
   */

  const deleteTask = async (id: number) => {
    try {
      await api.delete(`/tasks/${id}`);

      setTasks((prev) => prev.filter((task) => task.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  const todoTasks = tasks.filter((task) => task.status === "todo");

  const doneTasks = tasks.filter((task) => task.status === "done");

  if (loading) {
    return <div className="p-10 text-center">Loading...</div>;
  }

  if (error) {
    return <div className="p-10 text-center text-red-500">{error}</div>;
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8 text-black">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 ">Mini Kanban Task Manager</h1>

        <AddTask onAdd={addTask} />

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-4">To Do</h2>

            {todoTasks.length === 0 ? (
              <p className="text-gray-500">No tasks available</p>
            ) : (
              todoTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onMove={moveTask}
                  onDelete={deleteTask}
                />
              ))
            )}
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">Done</h2>

            {doneTasks.length === 0 ? (
              <p className="text-gray-500">No tasks available</p>
            ) : (
              doneTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onMove={moveTask}
                  onDelete={deleteTask}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
