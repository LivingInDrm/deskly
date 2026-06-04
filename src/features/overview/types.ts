export type DashboardKpis = {
  newThisWeek: number;
  newDelta: number | null;
  resolvedThisWeek: number;
  resolvedDelta: number | null;
  openInquiries: number;
  openTasks: number;
  avgResolutionHours: number | null;
};

export type TrendPoint = { date: string; label: string; received: number; resolved: number };

export type Breakdown = { key: string; label: string; count: number };

export type RecentInquiry = {
  id: string;
  customerName: string;
  subject: string;
  status: string;
  priority: string;
  createdAt: string;
};

export type DashboardStats = {
  kpis: DashboardKpis;
  trend: TrendPoint[];
  statusBreakdown: Breakdown[];
  recent: RecentInquiry[];
};
