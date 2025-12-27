export type TaskStatus = 'pending' | 'done';

export interface Task {
  id: string;
  title: string;
  dueDate: string;
  status: TaskStatus;
  createdAt: string;
}

export type SortBy = 'date' | 'name';
export type SortOrder = 'asc' | 'desc';
export type FilterStatus = 'all' | TaskStatus;
