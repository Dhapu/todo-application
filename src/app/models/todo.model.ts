export type TodoPriority = 'High' | 'Medium' | 'Low';

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  priority: TodoPriority;
  dueDate: string;
  order: number;
}

export type TodoFilter = 'all' | 'completed' | 'pending';
