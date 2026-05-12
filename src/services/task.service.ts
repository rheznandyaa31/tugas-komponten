import {Task, TaskFilter, TaskStats} from '../types/task.type';
import {validateTask} from '../utils/validation';

export class TaskService {
  static filterTasks(tasks: Task[], filter: TaskFilter): Task[] {
    switch (filter) {
      case 'Penting':
        return tasks.filter(t => t.category === 'penting');
      case 'Biasa':
        return tasks.filter(t => t.category === 'biasa');
      case 'Selesai':
        return tasks.filter(t => t.is_completed === 1);
      case 'Belum Selesai':
        return tasks.filter(t => t.is_completed === 0);
      default:
        return tasks;
    }
  }

  static calculateStats(tasks: Task[]): TaskStats {
    return {
      total: tasks.length,
      completed: tasks.filter(t => t.is_completed === 1).length,
      incomplete: tasks.filter(t => t.is_completed === 0).length,
      important: tasks.filter(t => t.category === 'penting').length,
      normal: tasks.filter(t => t.category === 'biasa').length,
    };
  }

  static validate(task: Omit<Task, 'id' | 'is_completed' | 'user_id'>): string | null {
    return validateTask(task);
  }
}
