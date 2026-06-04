import { queryOptions } from '@tanstack/react-query';
import { listTasks } from './actions';

export const taskKeys = {
  all: ['tasks'] as const
};

export const tasksQueryOptions = () =>
  queryOptions({
    queryKey: taskKeys.all,
    queryFn: () => listTasks()
  });
