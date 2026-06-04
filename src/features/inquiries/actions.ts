'use server';

import type { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { getServerSession } from '@/lib/get-session';
import type {
  InquiriesResponse,
  InquiryByIdResponse,
  InquiryFilters,
  InquiryMutationPayload,
  Inquiry
} from './types';

async function requireSession() {
  const session = await getServerSession();
  if (!session) throw new Error('Unauthorized');
  return session;
}

function serialize(i: {
  id: string;
  customerName: string;
  customerEmail: string;
  customerCompany: string | null;
  channel: string;
  subject: string;
  message: string;
  status: string;
  priority: string;
  assignee: string | null;
  resolvedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}): Inquiry {
  return {
    ...i,
    resolvedAt: i.resolvedAt ? i.resolvedAt.toISOString() : null,
    createdAt: i.createdAt.toISOString(),
    updatedAt: i.updatedAt.toISOString()
  };
}

const splitList = (v?: string) =>
  v
    ? String(v)
        .split(/[.,]/)
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

const SORTABLE = new Set(['subject', 'customerName', 'status', 'priority', 'channel', 'createdAt']);

function buildOrderBy(sort?: string): Prisma.InquiryOrderByWithRelationInput {
  if (sort) {
    try {
      const parsed = JSON.parse(sort) as { id: string; desc: boolean }[];
      if (parsed.length > 0 && SORTABLE.has(parsed[0].id)) {
        return { [parsed[0].id]: parsed[0].desc ? 'desc' : 'asc' };
      }
    } catch {
      // ignore malformed sort
    }
  }
  return { createdAt: 'desc' };
}

export async function listInquiries(filters: InquiryFilters): Promise<InquiriesResponse> {
  await requireSession();

  const page = Math.max(1, filters.page ?? 1);
  const limit = Math.max(1, filters.limit ?? 10);

  const status = splitList(filters.status);
  const priority = splitList(filters.priority);
  const channel = splitList(filters.channel);
  const search = filters.search?.trim();

  const where: Prisma.InquiryWhereInput = {
    ...(status.length ? { status: { in: status } } : {}),
    ...(priority.length ? { priority: { in: priority } } : {}),
    ...(channel.length ? { channel: { in: channel } } : {}),
    ...(search
      ? {
          // SQLite LIKE is case-insensitive for ASCII, so no `mode` needed.
          OR: [
            { customerName: { contains: search } },
            { customerEmail: { contains: search } },
            { customerCompany: { contains: search } },
            { subject: { contains: search } }
          ]
        }
      : {})
  };

  const [total, rows] = await Promise.all([
    prisma.inquiry.count({ where }),
    prisma.inquiry.findMany({
      where,
      orderBy: buildOrderBy(filters.sort),
      skip: (page - 1) * limit,
      take: limit
    })
  ]);

  return {
    success: true,
    time: new Date().toISOString(),
    total_inquiries: total,
    offset: (page - 1) * limit,
    limit,
    inquiries: rows.map(serialize)
  };
}

export async function getInquiry(id: string): Promise<InquiryByIdResponse> {
  await requireSession();
  const inquiry = await prisma.inquiry.findUnique({ where: { id } });
  return { success: Boolean(inquiry), inquiry: inquiry ? serialize(inquiry) : null };
}

export async function createInquiry(payload: InquiryMutationPayload) {
  await requireSession();
  const inquiry = await prisma.inquiry.create({
    data: {
      customerName: payload.customerName,
      customerEmail: payload.customerEmail,
      customerCompany: payload.customerCompany || null,
      channel: payload.channel,
      subject: payload.subject,
      message: payload.message,
      status: payload.status,
      priority: payload.priority,
      assignee: payload.assignee || null,
      resolvedAt: payload.status === 'resolved' || payload.status === 'closed' ? new Date() : null
    }
  });
  return { success: true, inquiry: serialize(inquiry) };
}

export async function updateInquiry(id: string, payload: InquiryMutationPayload) {
  await requireSession();
  const existing = await prisma.inquiry.findUnique({ where: { id } });
  if (!existing) return { success: false, inquiry: null };

  const becameResolved =
    (payload.status === 'resolved' || payload.status === 'closed') &&
    existing.status !== 'resolved' &&
    existing.status !== 'closed';
  const reopened =
    payload.status !== 'resolved' &&
    payload.status !== 'closed' &&
    (existing.status === 'resolved' || existing.status === 'closed');

  const inquiry = await prisma.inquiry.update({
    where: { id },
    data: {
      customerName: payload.customerName,
      customerEmail: payload.customerEmail,
      customerCompany: payload.customerCompany || null,
      channel: payload.channel,
      subject: payload.subject,
      message: payload.message,
      status: payload.status,
      priority: payload.priority,
      assignee: payload.assignee || null,
      ...(becameResolved ? { resolvedAt: new Date() } : {}),
      ...(reopened ? { resolvedAt: null } : {})
    }
  });
  return { success: true, inquiry: serialize(inquiry) };
}

export async function deleteInquiry(id: string) {
  await requireSession();
  await prisma.inquiry.delete({ where: { id } });
  return { success: true };
}
