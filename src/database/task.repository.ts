import {getDBConnection} from './sqlite';
import {Task} from '../types/task.type';

export class TaskRepository {
  static async getAllTasks(userId: number): Promise<Task[]> {
    const db = await getDBConnection();
    return await db.getAllAsync<Task>('SELECT * FROM tasks WHERE user_id = ? ORDER BY created_at DESC', [userId]);
  }

  static async addTask(task: Task): Promise<void> {
    const db = await getDBConnection();
    const {user_id, title, description, due_date, category, is_completed} = task;
    await db.runAsync(
      `INSERT INTO tasks (user_id, title, description, due_date, category, is_completed)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [user_id, title, description || null, due_date, category, is_completed]
    );
  }

  static async updateTask(task: Task): Promise<void> {
    if (!task.id) return;
    const db = await getDBConnection();
    const {id, user_id, title, description, due_date, category, is_completed} = task;
    await db.runAsync(
      `UPDATE tasks 
       SET title = ?, description = ?, due_date = ?, category = ?, is_completed = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ? AND user_id = ?`,
      [title, description || null, due_date, category, is_completed, id, user_id]
    );
  }

  static async deleteTask(id: number, userId: number): Promise<void> {
    const db = await getDBConnection();
    await db.runAsync('DELETE FROM tasks WHERE id = ? AND user_id = ?', [id, userId]);
  }

  static async toggleComplete(id: number, userId: number, is_completed: number): Promise<void> {
    const db = await getDBConnection();
    await db.runAsync(
      'UPDATE tasks SET is_completed = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?',
      [is_completed, id, userId]
    );
  }

  static async getTaskStats(userId: number): Promise<any[]> {
    const db = await getDBConnection();
    const query = `
      SELECT 
        date(created_at) as date,
        COUNT(*) as total,
        SUM(CASE WHEN is_completed = 1 THEN 1 ELSE 0 END) as completed
      FROM tasks 
      WHERE user_id = ? AND created_at >= date('now', '-7 days')
      GROUP BY date(created_at)
      ORDER BY date ASC
    `;
    return await db.getAllAsync(query, [userId]);
  }
}
