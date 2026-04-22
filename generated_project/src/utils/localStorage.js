// src/utils/localStorage.js
/**
 * @typedef {Object} Task
 * @property {string} id - Unique identifier for the task.
 * @property {string} title - Title of the task.
 * @property {string} [description] - Optional detailed description.
 * @property {boolean} completed - Completion status of the task.
 */

/**
 * Loads tasks from the browser's localStorage.
 *
 * @returns {Task[]} An array of task objects. Returns an empty array if no data is
 *                    present or if the stored data is corrupted.
 */
export function loadTasks() {
  const raw = localStorage.getItem('todoMasterTasks');
  if (!raw) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw);
    // Ensure the parsed value is an array of objects with the required fields.
    if (!Array.isArray(parsed)) {
      console.warn('todoMasterTasks data is not an array. Returning empty list.');
      return [];
    }
    // Basic validation of each task object.
    const tasks = parsed.filter((t) => {
      return (
        t &&
        typeof t.id === 'string' &&
        typeof t.title === 'string' &&
        typeof t.completed === 'boolean'
      );
    });
    return /** @type {Task[]} */ (tasks);
  } catch (e) {
    console.warn('Failed to parse todoMasterTasks from localStorage:', e);
    return [];
  }
}

/**
 * Saves an array of tasks to the browser's localStorage.
 *
 * @param {Task[]} tasks - The tasks to persist.
 */
export function saveTasks(tasks) {
  try {
    const serialized = JSON.stringify(tasks);
    localStorage.setItem('todoMasterTasks', serialized);
  } catch (e) {
    console.warn('Failed to serialize tasks for localStorage:', e);
  }
}
