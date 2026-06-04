'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useMutation, useSuspenseQuery } from '@tanstack/react-query';
import { notFound } from 'next/navigation';
import { format, formatDistanceToNow } from 'date-fns';
import { toast } from 'sonner';
import { AlertModal } from '@/components/modal/alert-modal';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Icons } from '@/components/icons';
import { cn } from '@/lib/utils';
import { inquiryByIdOptions } from '../queries';
import { updateInquiryMutation } from '../mutations';
import {
  CHANNEL_OPTIONS,
  PRIORITY_OPTIONS,
  STATUS_OPTIONS,
  TEAM_MEMBERS,
  findOption
} from '../constants';
import type { Inquiry } from '../types';

function initials(name: string) {
  return (
    name
      .trim()
      .split(/\s+/)
      .map((p) => p[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || '?'
  );
}

function MetaBadge({ value, options }: { value: string; options: typeof STATUS_OPTIONS }) {
  const opt = findOption(options, value);
  const Icon = opt?.icon;
  return (
    <Badge variant='outline' className={cn('gap-1 border-transparent font-medium', opt?.badgeClass)}>
      {Icon && <Icon className='size-3' />}
      {opt?.label ?? value}
    </Badge>
  );
}

export default function InquiryDetail({ id }: { id: string }) {
  const { data } = useSuspenseQuery(inquiryByIdOptions(id));
  if (!data?.success || !data.inquiry) notFound();
  return <InquiryDetailView inquiry={data.inquiry} />;
}

function InquiryDetailView({ inquiry }: { inquiry: Inquiry }) {
  const router = useRouter();
  const [status, setStatus] = useState(inquiry.status);
  const [priority, setPriority] = useState(inquiry.priority);
  const [assignee, setAssignee] = useState(inquiry.assignee ?? 'unassigned');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const dirty =
    status !== inquiry.status ||
    priority !== inquiry.priority ||
    (assignee === 'unassigned' ? null : assignee) !== inquiry.assignee;

  function buildPayload(overrides?: Partial<{ status: string }>) {
    return {
      customerName: inquiry.customerName,
      customerEmail: inquiry.customerEmail,
      customerCompany: inquiry.customerCompany,
      channel: inquiry.channel,
      subject: inquiry.subject,
      message: inquiry.message,
      status: overrides?.status ?? status,
      priority,
      assignee: assignee === 'unassigned' ? null : assignee
    };
  }

  const updateMutation = useMutation({
    ...updateInquiryMutation,
    onSuccess: () => {
      toast.success('Inquiry updated');
      router.refresh();
    },
    onError: () => toast.error('Failed to update inquiry')
  });

  const deleteMutation = useMutation({
    mutationFn: async () => {
      const { deleteInquiry } = await import('../actions');
      return deleteInquiry(inquiry.id);
    },
    onSuccess: () => {
      toast.success('Inquiry deleted');
      router.push('/dashboard/inquiries');
    },
    onError: () => toast.error('Failed to delete inquiry')
  });

  const isResolved = inquiry.status === 'resolved' || inquiry.status === 'closed';

  return (
    <>
      <AlertModal
        isOpen={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={() => deleteMutation.mutate()}
        loading={deleteMutation.isPending}
      />

      <div className='mb-4'>
        <Button variant='ghost' size='sm' className='-ml-2' onClick={() => router.push('/dashboard/inquiries')}>
          <Icons.chevronLeft className='mr-1 size-4' /> All inquiries
        </Button>
      </div>

      <div className='flex flex-col gap-2'>
        <div className='flex flex-wrap items-center gap-2'>
          <MetaBadge value={inquiry.status} options={STATUS_OPTIONS} />
          <MetaBadge value={inquiry.priority} options={PRIORITY_OPTIONS} />
          <span className='text-muted-foreground text-sm'>
            via {findOption(CHANNEL_OPTIONS, inquiry.channel)?.label ?? inquiry.channel}
          </span>
        </div>
        <h1 className='text-2xl font-semibold tracking-tight'>{inquiry.subject}</h1>
        <p className='text-muted-foreground text-sm'>
          Received {format(new Date(inquiry.createdAt), 'MMMM d, yyyy')} ·{' '}
          {formatDistanceToNow(new Date(inquiry.createdAt), { addSuffix: true })}
        </p>
      </div>

      <div className='mt-6 grid gap-6 lg:grid-cols-3'>
        {/* Main */}
        <div className='flex flex-col gap-6 lg:col-span-2'>
          <Card>
            <CardHeader className='flex flex-row items-center gap-3'>
              <Avatar className='size-10'>
                <AvatarFallback>{initials(inquiry.customerName)}</AvatarFallback>
              </Avatar>
              <div className='grid'>
                <CardTitle className='text-base'>{inquiry.customerName}</CardTitle>
                <span className='text-muted-foreground text-sm'>
                  {inquiry.customerEmail}
                  {inquiry.customerCompany ? ` · ${inquiry.customerCompany}` : ''}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <p className='text-sm leading-relaxed whitespace-pre-wrap'>{inquiry.message}</p>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className='flex flex-col gap-6'>
          <Card>
            <CardHeader>
              <CardTitle className='text-base'>Manage</CardTitle>
            </CardHeader>
            <CardContent className='flex flex-col gap-4'>
              <div className='grid gap-2'>
                <Label>Status</Label>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUS_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className='grid gap-2'>
                <Label>Priority</Label>
                <Select value={priority} onValueChange={setPriority}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {PRIORITY_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className='grid gap-2'>
                <Label>Assignee</Label>
                <Select value={assignee} onValueChange={setAssignee}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='unassigned'>Unassigned</SelectItem>
                    {TEAM_MEMBERS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button
                onClick={() => updateMutation.mutate({ id: inquiry.id, values: buildPayload() })}
                disabled={!dirty || updateMutation.isPending}
              >
                {updateMutation.isPending && <Icons.spinner className='mr-2 size-4 animate-spin' />}
                Save changes
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent className='flex flex-col gap-2 pt-6'>
              {!isResolved && (
                <Button
                  variant='outline'
                  onClick={() => {
                    setStatus('resolved');
                    updateMutation.mutate({
                      id: inquiry.id,
                      values: buildPayload({ status: 'resolved' })
                    });
                  }}
                  disabled={updateMutation.isPending}
                >
                  <Icons.circleCheck className='mr-2 size-4' /> Mark resolved
                </Button>
              )}
              <Separator />
              <Button
                variant='ghost'
                className='text-destructive hover:text-destructive justify-start'
                onClick={() => setConfirmDelete(true)}
              >
                <Icons.trash className='mr-2 size-4' /> Delete inquiry
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
