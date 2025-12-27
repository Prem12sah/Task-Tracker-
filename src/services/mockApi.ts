import { Task } from '@/types/task';

const STORAGE_KEY = 'task-tracker-tasks';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const getStoredTasks = (): Task[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  // Initialize with sample tasks
  const sampleTasks: Task[] = [
    {
      id: '1',
      title: 'Complete project proposal',
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'pending',
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      title: 'Review design mockups',
      dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'pending',
      createdAt: new Date().toISOString(),
    },
    {
      id: '3',
      title: 'Setup development environment',
      dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'done',
      createdAt: new Date().toISOString(),
    },
  ];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleTasks));
  return sampleTasks;
};

const setStoredTasks = (tasks: Task[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

export const mockApi = {
  async getTasks(): Promise<Task[]> {
    await delay(300);
    return getStoredTasks();
  },

  async createTask(task: Omit<Task, 'id' | 'createdAt'>): Promise<Task> {
    await delay(200);
    const tasks = getStoredTasks();
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    tasks.push(newTask);
    setStoredTasks(tasks);
    return newTask;
  },

  async updateTask(id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>): Promise<Task> {
    await delay(200);
    const tasks = getStoredTasks();
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) throw new Error('Task not found');
    tasks[index] = { ...tasks[index], ...updates };
    setStoredTasks(tasks);
    return tasks[index];
  },

  async deleteTask(id: string): Promise<void> {
    await delay(200);
    const tasks = getStoredTasks();
    const filtered = tasks.filter(t => t.id !== id);
    setStoredTasks(filtered);
  },
};
