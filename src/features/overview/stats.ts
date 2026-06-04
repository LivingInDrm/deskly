'use server';

import { differenceInHours, eachDayOfInterval, format, startOfDay, startOfWeek, subDays, subWeeks } from 'date-fns';
import { prisma } from '@/lib/prisma';
import { getServerSession } from '@/lib/get-session';
import { STATUS_OPTIONS } from '@/features/inquiries/constants';
import type { DashboardStats } from './types';

function pctDelta(current: number, previous: number): number | null {
  if (previous === 0) return current > 0 ? 100 : null;
  return Math.round(((current - previous) / previous) * 100);
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const session = await getServerSession();
  if (!session) throw new Error('Unauthorized');

  const now = new Date();
  const weekStart = startOfWeek(now, { weekStartsOn: 1 });
  const lastWeekStart = subWeeks(weekStart, 1);
  const trendStart = startOfDay(subDays(now, 13));

  const [
    newThisWeek,
    newLastWeek,
    resolvedThisWeek,
    resolvedLastWeek,
    openInquiries,
    openTasks,
    resolvedForAvg,
    trendRows,
    statusGroups,
    recentRows
  ] = await Promise.all([
    prisma.inquiry.count({ where: { createdAt: { gte: weekStart } } }),
    prisma.inquiry.count({ where: { createdAt: { gte: lastWeekStart, lt: weekStart } } }),
    prisma.inquiry.count({ where: { resolvedAt: { gte: weekStart } } }),
    prisma.inquiry.count({ where: { resolvedAt: { gte: lastWeekStart, lt: weekStart } } }),
    prisma.inquiry.count({ where: { status: { in: ['new', 'in_progress'] } } }),
    prisma.task.count({ where: { status: { not: 'done' } } }),
    prisma.inquiry.findMany({
      where: { resolvedAt: { gte: weekStart } },
      select: { createdAt: true, resolvedAt: true }
    }),
    prisma.inquiry.findMany({
      where: { OR: [{ createdAt: { gte: trendStart } }, { resolvedAt: { gte: trendStart } }] },
      select: { createdAt: true, resolvedAt: true }
    }),
    prisma.inquiry.groupBy({ by: ['status'], _count: { _all: true } }),
    prisma.inquiry.findMany({
      orderBy: { createdAt: 'desc' },
      take: 6,
      select: { id: true, customerName: true, subject: true, status: true, priority: true, createdAt: true }
    })
  ]);

  // Average resolution time (hours) for inquiries resolved this week.
  let avgResolutionHours: number | null = null;
  if (resolvedForAvg.length > 0) {
    const total = resolvedForAvg.reduce(
      (sum, r) => sum + (r.resolvedAt ? differenceInHours(r.resolvedAt, r.createdAt) : 0),
      0
    );
    avgResolutionHours = Math.round((total / resolvedForAvg.length) * 10) / 10;
  }

  // Daily trend buckets for the last 14 days.
  const days = eachDayOfInterval({ start: trendStart, end: startOfDay(now) });
  const trend = days.map((day) => {
    const key = format(day, 'yyyy-MM-dd');
    let received = 0;
    let resolved = 0;
    for (const r of trendRows) {
      if (format(startOfDay(r.createdAt), 'yyyy-MM-dd') === key) received++;
      if (r.resolvedAt && format(startOfDay(r.resolvedAt), 'yyyy-MM-dd') === key) resolved++;
    }
    return { date: key, label: format(day, 'MMM d'), received, resolved };
  });

  const statusBreakdown = STATUS_OPTIONS.map((opt) => ({
    key: opt.value,
    label: opt.label,
    count: statusGroups.find((g) => g.status === opt.value)?._count._all ?? 0
  }));

  return {
    kpis: {
      newThisWeek,
      newDelta: pctDelta(newThisWeek, newLastWeek),
      resolvedThisWeek,
      resolvedDelta: pctDelta(resolvedThisWeek, resolvedLastWeek),
      openInquiries,
      openTasks,
      avgResolutionHours
    },
    trend,
    statusBreakdown,
    recent: recentRows.map((r) => ({
      id: r.id,
      customerName: r.customerName,
      subject: r.subject,
      status: r.status,
      priority: r.priority,
      createdAt: r.createdAt.toISOString()
    }))
  };
}
