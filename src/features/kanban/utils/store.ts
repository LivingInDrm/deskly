// Shared board types. Task data now lives in the database (see ../actions.ts);
// this module only holds the shapes used by the board UI components.

export const COLUMN_ORDER = ['todo', 'in_progress', 'done'];

export type Priority = 'low' | 'medium' | 'high';

export type Task = {
  id: string;
  title: string;
  priority: Priority;
  description?: string;
  assignee?: string;
  dueDate?: string;
};
