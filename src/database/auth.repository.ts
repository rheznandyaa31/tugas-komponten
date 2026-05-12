import { getDBConnection } from './sqlite';
import { User, LoginCredentials } from '../types/auth.type';

export const authRepository = {
  register: async (credentials: LoginCredentials): Promise<void> => {
    const db = await getDBConnection();
    await db.runAsync(
      'INSERT INTO users (username, password) VALUES (?, ?)',
      [credentials.username, credentials.password ?? '']
    );
  },

  login: async (credentials: LoginCredentials): Promise<User | null> => {
    const db = await getDBConnection();
    const result = await db.getFirstAsync<User>(
      'SELECT id, username FROM users WHERE username = ? AND password = ?',
      [credentials.username, credentials.password ?? '']
    );
    return result;
  },

  getUserByUsername: async (username: string): Promise<User | null> => {
    const db = await getDBConnection();
    const result = await db.getFirstAsync<User>(
      'SELECT id, username FROM users WHERE username = ?',
      [username]
    );
    return result;
  },

  hasUsers: async (): Promise<boolean> => {
    const db = await getDBConnection();
    const result = await db.getFirstAsync<{count: number}>('SELECT COUNT(*) as count FROM users');
    return (result?.count ?? 0) > 0;
  },

  saveSession: async (user: User): Promise<void> => {
    const db = await getDBConnection();
    await db.runAsync('DELETE FROM sessions');
    await db.runAsync(
      'INSERT INTO sessions (user_id, username) VALUES (?, ?)',
      [user.id, user.username]
    );
  },

  getSession: async (): Promise<User | null> => {
    const db = await getDBConnection();
    const result = await db.getFirstAsync<{user_id: number, username: string}>(
      'SELECT user_id as id, username FROM sessions LIMIT 1'
    );
    return result as User | null;
  },

  clearSession: async (): Promise<void> => {
    const db = await getDBConnection();
    await db.runAsync('DELETE FROM sessions');
  }
};
