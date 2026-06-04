'use client';
import { Badge } from '@/components/ui/badge';
import { DataTableColumnHeader } from '@/components/ui/table/data-table-column-header';
import { Column, ColumnDef } from '@tanstack/react-table';
import { Icons } from '@/components/icons';
import Link from 'next/link';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import type { Inquiry } from '../../types';
import { CHANNEL_OPTIONS, PRIORITY_OPTIONS, STATUS_OPTIONS, findOption } from '../../constants';
import { CellAction } from './cell-action';

function StatusBadge({ value, options }: { value: string; options: typeof STATUS_OPTIONS }) {
  const opt = findOption(options, value);
  const Icon = opt?.icon;
  return (
    <Badge variant='outline' className={cn('gap-1 border-transparent font-medium', opt?.badgeClass)}>
      {Icon && <Icon className='size-3' />}
      {opt?.label ?? value}
    </Badge>
  );
}

export const columns: ColumnDef<Inquiry>[] = [
  {
    id: 'subject',
    accessorKey: 'subject',
    header: ({ column }: { column: Column<Inquiry, unknown> }) => (
      <DataTableColumnHeader column={column} title='Subject' />
    ),
    cell: ({ row }) => {
      const inq = row.original;
      return (
        <Link href={`/dashboard/inquiries/${inq.id}`} className='flex max-w-[320px] flex-col'>
          <span className='truncate font-medium hover:underline'>{inq.subject}</span>
          <span className='text-muted-foreground truncate text-xs'>
            {inq.customerName} · {inq.customerEmail}
          </span>
        </Link>
      );
    },
    meta: {
      label: 'Subject',
      placeholder: 'Search by customer or subject…',
      variant: 'text',
      icon: Icons.search
    },
    enableColumnFilter: true
  },
  {
    id: 'status',
    accessorKey: 'status',
    header: ({ column }: { column: Column<Inquiry, unknown> }) => (
      <DataTableColumnHeader column={column} title='Status' />
    ),
    cell: ({ cell }) => <StatusBadge value={cell.getValue<string>()} options={STATUS_OPTIONS} />,
    enableColumnFilter: true,
    meta: { label: 'Status', variant: 'multiSelect', options: STATUS_OPTIONS }
  },
  {
    id: 'priority',
    accessorKey: 'priority',
    header: ({ column }: { column: Column<Inquiry, unknown> }) => (
      <DataTableColumnHeader column={column} title='Priority' />
    ),
    cell: ({ cell }) => <StatusBadge value={cell.getValue<string>()} options={PRIORITY_OPTIONS} />,
    enableColumnFilter: true,
    meta: { label: 'Priority', variant: 'multiSelect', options: PRIORITY_OPTIONS }
  },
  {
    id: 'channel',
    accessorKey: 'channel',
    enableSorting: false,
    header: ({ column }: { column: Column<Inquiry, unknown> }) => (
      <DataTableColumnHeader column={column} title='Channel' />
    ),
    cell: ({ cell }) => (
      <span className='text-muted-foreground'>
        {findOption(CHANNEL_OPTIONS, cell.getValue<string>())?.label ?? cell.getValue<string>()}
      </span>
    ),
    enableColumnFilter: true,
    meta: { label: 'Channel', variant: 'multiSelect', options: CHANNEL_OPTIONS }
  },
  {
    id: 'assignee',
    accessorKey: 'assignee',
    enableSorting: false,
    header: 'Assignee',
    cell: ({ cell }) => {
      const v = cell.getValue<string | null>();
      return v ? <span>{v}</span> : <span className='text-muted-foreground'>Unassigned</span>;
    }
  },
  {
    id: 'createdAt',
    accessorKey: 'createdAt',
    header: ({ column }: { column: Column<Inquiry, unknown> }) => (
      <DataTableColumnHeader column={column} title='Received' />
    ),
    cell: ({ cell }) => (
      <span className='text-muted-foreground text-sm whitespace-nowrap'>
        {format(new Date(cell.getValue<string>()), 'MMM d, yyyy')}
      </span>
    )
  },
  {
    id: 'actions',
    cell: ({ row }) => <CellAction data={row.original} />
  }
];
