import {useState, useEffect, useCallback} from 'react';
import {Task, TaskFilter, TaskStats} from '../types/task.type';
import {TaskRepository} from '../database/task.repository';
import {TaskService} from '../services/task.service';
import {useAuth} from '../context/AuthContext';

export const useTasks = () => {
  const {user} = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<TaskFilter>("Semua");
  const [stats, setStats] = useState<TaskStats>({
    total: 0,
    completed: 0,
    incomplete: 0,
    important: 0,
    normal: 0,
  });
  const [chartData, setChartData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshTasks = useCallback(async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      const allTasks = await TaskRepository.getAllTasks(user.id);
      const rawChartStats = await TaskRepository.getTaskStats(user.id);
      setTasks(allTasks);
      setStats(TaskService.calculateStats(allTasks));
      setChartData(rawChartStats);
    } catch (error) {
      console.error('Error refreshing tasks:', error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    refreshTasks();
  }, [refreshTasks]);

  useEffect(() => {
    setFilteredTasks(TaskService.filterTasks(tasks, filter));
  }, [tasks, filter]);

  const addTask = async (task: Task) => {
    if (!user) return;
    await TaskRepository.addTask({ ...task, user_id: user.id });
    await refreshTasks();
  };

  const updateTask = async (task: Task) => {
    if (!user) return;
    await TaskRepository.updateTask({ ...task, user_id: user.id });
    await refreshTasks();
  };

  const deleteTask = async (id: number) => {
    if (!user) return;
    await TaskRepository.deleteTask(id, user.id);
    await refreshTasks();
  };

  const toggleComplete = async (id: number, currentStatus: number) => {
    if (!user) return;
    const newStatus = currentStatus === 1 ? 0 : 1;
    await TaskRepository.toggleComplete(id, user.id, newStatus);
    await refreshTasks();
  };

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    filter,
    setFilter,
    stats,
    chartData,
    loading,
    refreshTasks,
    addTask,
    updateTask,
    deleteTask,
    toggleComplete,
  };
};
