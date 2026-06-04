import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Icons } from '@/components/icons';
import type { DashboardKpis as Kpis } from '../types';

function Delta({ value }: { value: number | null }) {
  if (value === null) return null;
  const up = value >= 0;
  const Icon = up ? Icons.trendingUp : Icons.trendingDown;
  return (
    <Badge variant='outline' className='gap-1'>
      <Icon className='size-3' />
      {up ? '+' : ''}
      {value}%
    </Badge>
  );
}

export function DashboardKpis({ kpis }: { kpis: Kpis }) {
  const cards: { desc: string; value: string | number; delta: number | null; hint: string }[] = [
    {
      desc: 'New inquiries',
      value: kpis.newThisWeek,
      delta: kpis.newDelta,
      hint: 'This week vs last week'
    },
    {
      desc: 'Resolved',
      value: kpis.resolvedThisWeek,
      delta: kpis.resolvedDelta,
      hint: 'This week vs last week'
    },
    {
      desc: 'Open inquiries',
      value: kpis.openInquiries,
      delta: null,
      hint: 'Awaiting a reply'
    },
    {
      desc: 'Avg resolution',
      value: kpis.avgResolutionHours === null ? '—' : `${kpis.avgResolutionHours}h`,
      delta: null,
      hint: 'Time to resolve this week'
    }
  ];

  return (
    <div className='*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs sm:grid-cols-2 lg:grid-cols-4'>
      {cards.map((c) => (
        <Card key={c.desc} className='@container/card'>
          <CardHeader>
            <CardDescription>{c.desc}</CardDescription>
            <CardTitle className='text-2xl font-semibold tabular-nums @[250px]/card:text-3xl'>
              {c.value}
            </CardTitle>
            <CardAction>
              <Delta value={c.delta} />
            </CardAction>
          </CardHeader>
          <CardFooter className='text-muted-foreground text-sm'>{c.hint}</CardFooter>
        </Card>
      ))}
    </div>
  );
}
