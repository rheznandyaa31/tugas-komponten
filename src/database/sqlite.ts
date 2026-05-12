import * as SQLite from 'expo-sqlite';

const database_name = 'agenda_nusantara_db';
let dbInstance: SQLite.SQLiteDatabase | null = null;

export const getDBConnection = async () => {
  try {
    if (!dbInstance) {
      dbInstance = await SQLite.openDatabaseAsync(database_name);
    }
    return dbInstance;
  } catch (error) {
    console.error('Failed to open database:', error);
    throw error;
  }
};

export const initDatabase = async (): Promise<void> => {
  const db = await getDBConnection();
  
  // PRAGMA must be outside of a transaction
  await db.execAsync('PRAGMA journal_mode = WAL;');
  
  // Now create the table (transaction is optional here but good for safety)
  await db.withTransactionAsync(async () => {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL
      );
    `);

    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL DEFAULT 1,
        title TEXT NOT NULL,
        description TEXT,
        due_date TEXT NOT NULL,
        category TEXT NOT NULL,
        is_completed INTEGER DEFAULT 0,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id)
      );
    `);

    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS sessions (
        id INTEGER PRIMARY KEY DEFAULT 1,
        user_id INTEGER NOT NULL,
        username TEXT NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users (id)
      );
    `);
  });

  // Migration: Check if user_id column exists in tasks table (outside transaction)
  const tableInfo = await db.getAllAsync<{name: string}>('PRAGMA table_info(tasks)');
  const hasUserId = tableInfo.some(column => column.name === 'user_id');
  
  if (!hasUserId) {
    console.log('Migrating tasks table: adding user_id column');
    await db.execAsync('ALTER TABLE tasks ADD COLUMN user_id INTEGER NOT NULL DEFAULT 1');
  }
};
