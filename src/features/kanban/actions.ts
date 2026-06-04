'use server';

import { format } from 'date-fns';
import { prisma } from '@/lib/prisma';
import { getServerSession } from '@/lib/get-session';
import type { Task } from './utils/store';

async function requireSession() {
  const session = await getServerSession();
  if (!session) throw new Error('Unauthorized');
  return session;
}

export async function listTasks(): Promise<{ columns: Record<string, Task[]> }> {
  await requireSession();
  const rows = await prisma.task.findMany({
    orderBy: [{ order: 'asc' }, { createdAt: 'asc' }]
  });

  const columns: Record<string, Task[]> = { todo: [], in_progress: [], done: [] };
  for (const t of rows) {
    const col = columns[t.status] ? t.status : 'todo';
    columns[col].push({
      id: t.id,
      title: t.title,
      priority: t.priority as Task['priority'],
      description: t.description ?? undefined,
      assignee: undefined,
      dueDate: t.dueDate ? format(t.dueDate, 'MMM d') : undefined
    });
  }
  return { columns };
}

export async function createTask(input: {
  title: string;
  description?: string;
  priority?: string;
  dueDate?: string | null;
}) {
  await requireSession();
  // place new task at the top of the To-do column
  const min = await prisma.task.aggregate({ where: { status: 'todo' }, _min: { order: true } });
  const task = await prisma.task.create({
    data: {
      title: input.title,
      description: input.description || null,
      priority: input.priority || 'medium',
      status: 'todo',
      order: (min._min.order ?? 0) - 1,
      dueDate: input.dueDate ? new Date(input.dueDate) : null
    }
  });
  return { success: true, id: task.id };
}

export async function reorderTasks(items: { id: string; status: string; order: number }[]) {
  await requireSession();
  if (items.length === 0) return { success: true };
  await prisma.$transaction(
    items.map((it) =>
      prisma.task.update({ where: { id: it.id }, data: { status: it.status, order: it.order } })
    )
  );
  return { success: true };
}

export async function deleteTask(id: string) {
  await requireSession();
  await prisma.task.delete({ where: { id } });
  return { success: true };
}
