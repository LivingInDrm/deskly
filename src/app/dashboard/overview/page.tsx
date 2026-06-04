import PageContainer from '@/components/layout/page-container';
import { getServerSession } from '@/lib/get-session';
import { getDashboardStats } from '@/features/overview/stats';
import { DashboardKpis } from '@/features/overview/components/dashboard-kpis';
import { InquiriesTrendChart } from '@/features/overview/components/inquiries-trend-chart';
import { StatusDonut } from '@/features/overview/components/status-donut';
import { RecentInquiries } from '@/features/overview/components/recent-inquiries';

export const metadata = {
  title: 'Dashboard'
};

export default async function OverviewPage() {
  const session = await getServerSession();
  const stats = await getDashboardStats();
  const firstName = session?.user.name?.split(' ')[0] ?? 'there';

  return (
    <PageContainer>
      <div className='flex flex-1 flex-col gap-4'>
        <div>
          <h2 className='text-2xl font-bold tracking-tight'>Hi {firstName}, here&apos;s your week 👋</h2>
          <p className='text-muted-foreground text-sm'>A snapshot of how your customer desk is doing.</p>
        </div>

        <DashboardKpis kpis={stats.kpis} />

        <div className='grid grid-cols-1 gap-4 lg:grid-cols-7'>
          <div className='lg:col-span-4'>
            <InquiriesTrendChart data={stats.trend} />
          </div>
          <div className='lg:col-span-3'>
            <StatusDonut data={stats.statusBreakdown} />
          </div>
        </div>

        <RecentInquiries items={stats.recent} />
      </div>
    </PageContainer>
  );
}
