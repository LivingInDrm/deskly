import { mutationOptions } from '@tanstack/react-query';
import { getQueryClient } from '@/lib/query-client';
import { createTask, deleteTask } from './actions';
import { taskKeys } from './queries';

export const createTaskMutation = mutationOptions({
  mutationFn: (input: { title: string; description?: string; priority?: string }) =>
    createTask(input),
  onSuccess: () => {
    getQueryClient().invalidateQueries({ queryKey: taskKeys.all });
  }
});

export const deleteTaskMutation = mutationOptions({
  mutationFn: (id: string) => deleteTask(id),
  onSuccess: () => {
    getQueryClient().invalidateQueries({ queryKey: taskKeys.all });
  }
});
