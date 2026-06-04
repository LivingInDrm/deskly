import { NavGroup } from '@/types';

/**
 * Sidebar + Cmd+K navigation for Deskly.
 *
 * Kept intentionally small — a small-business owner manages three things here
 * (their dashboard, customer inquiries, and the team's tasks) plus account
 * pages. Add an `access` property to an item to gate it (see use-nav.ts).
 */
export const navGroups: NavGroup[] = [
  {
    label: 'Workspace',
    items: [
      {
        title: 'Dashboard',
        url: '/dashboard/overview',
        icon: 'dashboard',
        shortcut: ['d', 'd'],
        isActive: false,
        items: []
      },
      {
        title: 'Inquiries',
        url: '/dashboard/inquiries',
        icon: 'inbox',
        shortcut: ['i', 'i'],
        isActive: false,
        items: []
      },
      {
        title: 'Tasks',
        url: '/dashboard/tasks',
        icon: 'kanban',
        shortcut: ['t', 't'],
        isActive: false,
        items: []
      }
    ]
  },
  {
    label: 'Account',
    items: [
      {
        title: 'Pricing',
        url: '/dashboard/pricing',
        icon: 'billing',
        shortcut: ['p', 'p'],
        isActive: false,
        items: []
      },
      {
        title: 'Settings',
        url: '/dashboard/profile',
        icon: 'settings',
        shortcut: ['s', 's'],
        isActive: false,
        items: []
      }
    ]
  }
];
