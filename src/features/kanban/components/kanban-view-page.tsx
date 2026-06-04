import PageContainer from '@/components/layout/page-container';
import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import { getQueryClient } from '@/lib/query-client';
import { tasksQueryOptions } from '../queries';
import { KanbanBoard } from './kanban-board';
import NewTaskDialog from './new-task-dialog';

export default function KanbanViewPage() {
  const queryClient = getQueryClient();
  void queryClient.prefetchQuery(tasksQueryOptions());

  return (
    <PageContainer
      pageTitle='Tasks'
      pageDescription='Turn inquiries into work and move it across the board.'
      pageHeaderAction={<NewTaskDialog />}
    >
      <HydrationBoundary state={dehydrate(queryClient)}>
        <KanbanBoard />
      </HydrationBoundary>
    </PageContainer>
  );
}
