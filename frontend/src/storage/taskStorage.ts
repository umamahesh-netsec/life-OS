import type { Task } from '../data/lifeosData';

const TASKS_STORAGE_KEY = 'lifeos_tasks';

export function loadTasks(): Task[] | null {
  try {
    const storedTasks = localStorage.getItem(
      TASKS_STORAGE_KEY,
    );

    if (!storedTasks) {
      return null;
    }

    const parsedTasks: unknown = JSON.parse(storedTasks);

    if (!Array.isArray(parsedTasks)) {
      return null;
    }

    return parsedTasks as Task[];
  } catch (error) {
    console.error(
      'LifeOS: failed to load tasks',
      error,
    );

    return null;
  }
}

export function saveTasks(tasks: Task[]): void {
  try {
    localStorage.setItem(
      TASKS_STORAGE_KEY,
      JSON.stringify(tasks),
    );
  } catch (error) {
    console.error(
      'LifeOS: failed to save tasks',
      error,
    );
  }
}

export function clearStoredTasks(): void {
  localStorage.removeItem(TASKS_STORAGE_KEY);
}