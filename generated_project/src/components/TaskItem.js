// src/components/TaskItem.js
import React, { useState } from "react";

/**
 * TaskItem component – renders a single task with edit/delete capabilities.
 *
 * @param {{
 *   task: { id: string, title: string, description?: string, completed: boolean },
 *   onToggle: (id: string) => void,
 *   onEdit: (id: string, updates: { title?: string, description?: string }) => void,
 *   onDelete: (id: string) => void
 * }} props
 */
function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description ?? "");

  // When the task prop changes (e.g., after an external edit), keep local edit state in sync.
  React.useEffect(() => {
    if (!isEditing) {
      setEditTitle(task.title);
      setEditDescription(task.description ?? "");
    }
  }, [task, isEditing]);

  const handleSave = () => {
    const updates = {};
    if (editTitle !== task.title) updates.title = editTitle;
    // Only include description if it changed; allow empty string to clear it.
    if (editDescription !== (task.description ?? "")) updates.description = editDescription;
    onEdit(task.id, updates);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setEditDescription(task.description ?? "");
    setIsEditing(false);
  };

  const handleEditClick = () => {
    setIsEditing(true);
  };

  return (
    <div className="task-item" style={{ marginBottom: "1rem" }}>
      {isEditing ? (
        <div className="edit-mode">
          <div>
            <label>
              Title:
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />
            </label>
          </div>
          <div>
            <label>
              Description:
              <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
              />
            </label>
          </div>
          <button onClick={handleSave}>Save</button>
          <button onClick={handleCancel}>Cancel</button>
        </div>
      ) : (
        <div className="view-mode" style={{ display: "flex", alignItems: "center" }}>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            style={{ marginRight: "0.5rem" }}
          />
          <div style={{ flexGrow: 1 }}>
            <div>
              {task.completed ? (
                <s>{task.title}</s>
              ) : (
                <span>{task.title}</span>
              )}
            </div>
            {task.description && (
              <div style={{ fontSize: "0.9em", color: "#555" }}>{task.description}</div>
            )}
          </div>
          <button onClick={handleEditClick} style={{ marginLeft: "0.5rem" }}>
            Edit
          </button>
          <button onClick={() => onDelete(task.id)} style={{ marginLeft: "0.5rem" }}>
            Delete
          </button>
        </div>
      )}
    </div>
  );
}

export default TaskItem;
