// src/components/AddTask.js
import React, { useState } from "react";

/**
 * AddTask component – renders a form to create a new task.
 *
 * @param {{ onAdd: (task: { id: string, title: string, description?: string, completed: boolean }) => void }} props
 */
function AddTask({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Trim title to avoid whitespace‑only titles.
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      // Title is required – do nothing.
      return;
    }
    const newTask = {
      id: Date.now().toString(),
      title: trimmedTitle,
      // Include description only if non‑empty after trimming.
      ...(description.trim() && { description: description.trim() }),
      completed: false,
    };
    onAdd(newTask);
    // Reset form fields.
    setTitle("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>
          Title:
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </label>
      </div>
      <div>
        <label>
          Description:
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>
      </div>
      <button type="submit">Add Task</button>
    </form>
  );
}

export default AddTask;
