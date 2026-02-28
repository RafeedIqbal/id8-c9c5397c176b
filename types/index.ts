export type Priority = 'Low' | 'Medium' | 'High';
export type ColumnId = 'todo' | 'in-progress' | 'in-review' | 'done';

export interface User {
  id: string;
  name: string;
  avatarUrl: string;
  role: string;
}

export interface Label {
  id: string;
  name: string;
  colorHex: string;
}

export interface Comment {
  id: string;
  userId: string;
  content: string;
  timestamp: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  columnId: ColumnId;
  assigneeId: string | null;
  priority: Priority;
  labelIds: string[];
  dueDate: string | null;
  comments: Comment[];
  attachmentsCount: number;
}

export interface Column {
  id: ColumnId;
  title: string;
  order: number;
}

export interface ActivityLog {
  id: string;
  taskId: string;
  userId: string;
  action: string;
  timestamp: string;
}

export interface ProjectMetrics {
  totalTasks: number;
  completedThisWeek: number;
  overdueTasks: number;
  teamCapacity: number;
}