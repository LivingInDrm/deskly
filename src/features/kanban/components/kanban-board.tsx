'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Kanban, KanbanBoard as KanbanBoardPrimitive, KanbanOverlay } from '@/components/ui/kanban';
import { useSuspenseQuery } from '@tanstack/react-query';
import { tasksQueryOptions } from '../queries';
import { reorderTasks } from '../actions';
import { COLUMN_ORDER, type Task } from '../utils/store';
import { TaskColumn } from './board-column';
import { TaskCard } from './task-card';
import { createRestrictToContainer } from '../utils/restrict-to-container';

export function KanbanBoard() {
  const { data } = useSuspenseQuery(tasksQueryOptions());
  const [columns, setColumns] = useState<Record<string, Task[]>>(data.columns);
  const containerRef = useRef<HTMLDivElement>(null);

  // Re-sync local board state when the query cache updates (e.g. after adding a task).
  useEffect(() => {
    setColumns(data.columns);
  }, [data]);

  // eslint-disable-next-line react-hooks/exhaustive-deps -- factory function, stable after mount
  const restrictToBoard = useCallback(
    createRestrictToContainer(() => containerRef.current),
    []
  );

  const handleChange = (next: Record<string, Task[]>) => {
    setColumns(next);
    // Persist the new status + order of every card to the database.
    const items = COLUMN_ORDER.flatMap((status) =>
      (next[status] ?? []).map((t, index) => ({ id: t.id, status, order: index }))
    );
    void reorderTasks(items).catch(() => {});
  };

  return (
    <div ref={containerRef}>
      <Kanban
        value={columns}
        onValueChange={handleChange}
        getItemValue={(item) => item.id}
        modifiers={[restrictToBoard]}
        autoScroll={false}
      >
        <div className='w-full overflow-x-auto rounded-md pb-4'>
          <KanbanBoardPrimitive className='flex flex-col items-start gap-4 md:flex-row'>
            {COLUMN_ORDER.map((columnValue) => (
              <TaskColumn key={columnValue} value={columnValue} tasks={columns[columnValue] ?? []} />
            ))}
          </KanbanBoardPrimitive>
        </div>
        <KanbanOverlay>
          {({ value, variant }) => {
            if (variant === 'column') {
              const tasks = columns[value] ?? [];
              return <TaskColumn value={value} tasks={tasks} />;
            }

            const task = Object.values(columns)
              .flat()
              .find((task) => task.id === value);

            if (!task) return null;
            return <TaskCard task={task} />;
          }}
        </KanbanOverlay>
      </Kanban>
    </div>
  );
}
