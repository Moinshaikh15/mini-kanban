"use client";

import { Task } from "@/types/tasks";

interface TaskCardProps {
  task: Task;
  onMove: (id: number, status: "todo" | "done") => void;
  onDelete: (id: number) => void;
}

export default function TaskCard({ task, onMove, onDelete }: TaskCardProps) {
  return (
    <div className="bg-white rounded-lg p-4 shadow-md mb-3">
      <h3 className="font-medium">{task.title}</h3>

      <div className="flex gap-2 mt-4">
        <button
          onClick={() =>
            onMove(task.id, task.status === "todo" ? "done" : "todo")
          }
          className="bg-green-600 text-white px-3 py-1 rounded"
        >
          {task.status === "todo" ? "Mark Done" : "Move Back"}
        </button>

        <button
          onClick={() => onDelete(task.id)}
          className="bg-red-700 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
