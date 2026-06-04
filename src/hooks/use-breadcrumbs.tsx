'use client';

import { usePathname } from 'next/navigation';
import { useMemo } from 'react';

type BreadcrumbItem = {
  title: string;
  link: string;
};

// Custom breadcrumb trails for known routes. Anything else falls back to a
// trail generated from the path segments.
const routeMapping: Record<string, BreadcrumbItem[]> = {
  '/dashboard/overview': [{ title: 'Dashboard', link: '/dashboard/overview' }],
  '/dashboard/inquiries': [{ title: 'Inquiries', link: '/dashboard/inquiries' }],
  '/dashboard/inquiries/new': [
    { title: 'Inquiries', link: '/dashboard/inquiries' },
    { title: 'New', link: '/dashboard/inquiries/new' }
  ],
  '/dashboard/tasks': [{ title: 'Tasks', link: '/dashboard/tasks' }],
  '/dashboard/pricing': [{ title: 'Pricing', link: '/dashboard/pricing' }],
  '/dashboard/profile': [{ title: 'Settings', link: '/dashboard/profile' }]
};

function titleFor(segment: string) {
  // Hide id-like segments (e.g. an inquiry's cuid) behind a friendly label.
  if (segment.length > 12 && /^[a-z0-9]+$/i.test(segment)) return 'Detail';
  return segment.charAt(0).toUpperCase() + segment.slice(1);
}

export function useBreadcrumbs() {
  const pathname = usePathname();

  const breadcrumbs = useMemo(() => {
    if (routeMapping[pathname]) {
      return routeMapping[pathname];
    }

    const segments = pathname.split('/').filter(Boolean);
    return segments.map((segment, index) => {
      const path = `/${segments.slice(0, index + 1).join('/')}`;
      return {
        title: titleFor(segment),
        link: path
      };
    });
  }, [pathname]);

  return breadcrumbs;
}
