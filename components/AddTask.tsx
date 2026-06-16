"use client";

import { useState } from "react";

interface AddTaskProps {
  onAdd: (title: string) => void;
}

export default function AddTask({ onAdd }: AddTaskProps) {
  const [title, setTitle] = useState("");

  const handleSubmit = () => {
    if (!title.trim()) return;

    onAdd(title);
    setTitle("");
  };

  return (
    <div className="flex gap-3 mb-8">
      <input
        type="text"
        placeholder="Enter task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 border rounded-lg px-4 py-2"
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-5 py-2 rounded-lg"
      >
        Add Task
      </button>
    </div>
  );
}
