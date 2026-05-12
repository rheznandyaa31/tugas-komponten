export interface Task {
  id?: number;
  user_id: number;
  title: string;
  description?: string;
  due_date: string;
  category: 'penting' | 'biasa';
  is_completed: number;
  created_at?: string;
  updated_at?: string;
}

export type TaskFilter = "Semua" | "Penting" | "Biasa" | "Selesai" | "Belum Selesai";

export interface TaskStats {
  total: number;
  completed: number;
  incomplete: number;
  important: number;
  normal: number;
}
