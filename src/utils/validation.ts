import {Task} from '../types/task.type';

export const validateTask = (task: Partial<Task>): string | null => {
  if (!task.title || task.title.trim() === '') {
    return 'Title is required';
  }
  if (!task.due_date) {
    return 'Due date is required';
  }
  if (!task.category) {
    return 'Category is required';
  }
  return null;
};
