import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { STATUS_OPTIONS, findOption } from '@/features/inquiries/constants';
import type { RecentInquiry } from '../types';

export function RecentInquiries({ items }: { items: RecentInquiry[] }) {
  return (
    <Card>
      <CardHeader className='flex flex-row items-center justify-between'>
        <div>
          <CardTitle>Recent inquiries</CardTitle>
          <CardDescription>Latest to land in your inbox</CardDescription>
        </div>
        <Link
          href='/dashboard/inquiries'
          className='text-muted-foreground hover:text-foreground text-sm whitespace-nowrap'
        >
          View all →
        </Link>
      </CardHeader>
      <CardContent className='flex flex-col'>
        {items.length === 0 ? (
          <p className='text-muted-foreground py-6 text-center text-sm'>No inquiries yet.</p>
        ) : (
          items.map((i) => {
            const s = findOption(STATUS_OPTIONS, i.status);
            return (
              <Link
                key={i.id}
                href={`/dashboard/inquiries/${i.id}`}
                className='hover:bg-muted/40 -mx-2 flex items-center justify-between gap-4 rounded-md border-b px-2 py-3 last:border-b-0'
              >
                <div className='min-w-0'>
                  <p className='truncate text-sm font-medium'>{i.subject}</p>
                  <p className='text-muted-foreground truncate text-xs'>
                    {i.customerName} · {formatDistanceToNow(new Date(i.createdAt), { addSuffix: true })}
                  </p>
                </div>
                <Badge
                  variant='outline'
                  className={cn('shrink-0 border-transparent font-medium', s?.badgeClass)}
                >
                  {s?.label ?? i.status}
                </Badge>
              </Link>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
