'use client';

import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent
} from '@/components/ui/chart';
import type { TrendPoint } from '../types';

const chartConfig = {
  received: { label: 'Received', color: 'var(--chart-1)' },
  resolved: { label: 'Resolved', color: 'var(--chart-2)' }
} satisfies ChartConfig;

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className='text-muted-foreground flex items-center gap-1.5 text-xs'>
      <span className='size-2.5 rounded-[3px]' style={{ background: color }} />
      {label}
    </span>
  );
}

export function InquiriesTrendChart({ data }: { data: TrendPoint[] }) {
  return (
    <Card className='@container/card h-full'>
      <CardHeader>
        <div className='flex items-center justify-between'>
          <div>
            <CardTitle>Inquiry volume</CardTitle>
            <CardDescription>Received vs resolved · last 14 days</CardDescription>
          </div>
          <div className='flex gap-3'>
            <LegendDot color='var(--chart-1)' label='Received' />
            <LegendDot color='var(--chart-2)' label='Resolved' />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className='aspect-auto h-[260px] w-full'>
          <AreaChart data={data} margin={{ left: 4, right: 4, top: 8 }}>
            <defs>
              <linearGradient id='fillReceived' x1='0' y1='0' x2='0' y2='1'>
                <stop offset='5%' stopColor='var(--color-received)' stopOpacity={0.7} />
                <stop offset='95%' stopColor='var(--color-received)' stopOpacity={0.05} />
              </linearGradient>
              <linearGradient id='fillResolved' x1='0' y1='0' x2='0' y2='1'>
                <stop offset='5%' stopColor='var(--color-resolved)' stopOpacity={0.7} />
                <stop offset='95%' stopColor='var(--color-resolved)' stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey='label'
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={24}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent indicator='dot' />} />
            <Area
              dataKey='received'
              type='monotone'
              fill='url(#fillReceived)'
              stroke='var(--color-received)'
              strokeWidth={2}
            />
            <Area
              dataKey='resolved'
              type='monotone'
              fill='url(#fillResolved)'
              stroke='var(--color-resolved)'
              strokeWidth={2}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
