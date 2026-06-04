'use client';

import { Cell, Label, Pie, PieChart } from 'recharts';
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
import type { Breakdown } from '../types';

const COLORS: Record<string, string> = {
  new: 'var(--chart-1)',
  in_progress: 'var(--chart-2)',
  resolved: 'var(--chart-3)',
  closed: 'var(--chart-4)'
};

export function StatusDonut({ data }: { data: Breakdown[] }) {
  const total = data.reduce((s, d) => s + d.count, 0);
  const chartData = data.map((d) => ({ ...d, fill: COLORS[d.key] ?? 'var(--chart-5)' }));
  const chartConfig = Object.fromEntries(
    data.map((d) => [d.key, { label: d.label }])
  ) as ChartConfig;

  return (
    <Card className='@container/card flex h-full flex-col'>
      <CardHeader>
        <CardTitle>By status</CardTitle>
        <CardDescription>All inquiries</CardDescription>
      </CardHeader>
      <CardContent className='flex flex-1 flex-col justify-center'>
        <ChartContainer config={chartConfig} className='mx-auto h-[200px] w-[200px]'>
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent nameKey='label' hideLabel />}
            />
            <Pie data={chartData} dataKey='count' nameKey='label' innerRadius={55} strokeWidth={4}>
              {chartData.map((d) => (
                <Cell key={d.key} fill={d.fill} />
              ))}
              <Label
                content={({ viewBox }) => {
                  if (viewBox && 'cx' in viewBox && viewBox.cx != null) {
                    return (
                      <text x={viewBox.cx} y={viewBox.cy} textAnchor='middle' dominantBaseline='middle'>
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className='fill-foreground text-2xl font-bold'
                        >
                          {total}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy ?? 0) + 20}
                          className='fill-muted-foreground text-xs'
                        >
                          total
                        </tspan>
                      </text>
                    );
                  }
                  return null;
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className='mt-4 grid grid-cols-2 gap-x-4 gap-y-2'>
          {chartData.map((d) => (
            <div key={d.key} className='flex items-center gap-2 text-sm'>
              <span className='size-2.5 rounded-[3px]' style={{ background: d.fill }} />
              <span className='text-muted-foreground truncate'>{d.label}</span>
              <span className='ml-auto font-medium tabular-nums'>{d.count}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
