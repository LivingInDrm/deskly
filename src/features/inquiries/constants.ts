import { Icons } from '@/components/icons';

export type Option = {
  value: string;
  label: string;
  icon?: (typeof Icons)[keyof typeof Icons];
  badgeClass?: string;
};

export const STATUS_OPTIONS: Option[] = [
  {
    value: 'new',
    label: 'New',
    icon: Icons.sparkles,
    badgeClass: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
  },
  {
    value: 'in_progress',
    label: 'In progress',
    icon: Icons.clock,
    badgeClass: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
  },
  {
    value: 'resolved',
    label: 'Resolved',
    icon: Icons.circleCheck,
    badgeClass: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
  },
  {
    value: 'closed',
    label: 'Closed',
    icon: Icons.checks,
    badgeClass: 'bg-muted text-muted-foreground'
  }
];

export const PRIORITY_OPTIONS: Option[] = [
  {
    value: 'high',
    label: 'High',
    icon: Icons.trendingUp,
    badgeClass: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
  },
  {
    value: 'medium',
    label: 'Medium',
    icon: Icons.minus,
    badgeClass: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
  },
  {
    value: 'low',
    label: 'Low',
    icon: Icons.trendingDown,
    badgeClass: 'bg-muted text-muted-foreground'
  }
];

export const CHANNEL_OPTIONS: Option[] = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone' },
  { value: 'web', label: 'Web form' },
  { value: 'walk_in', label: 'Walk-in' }
];

// Team members an inquiry can be assigned to (matches the seed data).
export const TEAM_MEMBERS: Option[] = [
  { value: 'Maya Chen', label: 'Maya Chen' },
  { value: 'Diego Santos', label: 'Diego Santos' },
  { value: 'Priya Patel', label: 'Priya Patel' }
];

export function findOption(options: Option[], value: string | null | undefined) {
  return options.find((o) => o.value === value);
}
