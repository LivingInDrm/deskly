import { cache } from 'react';
import { headers } from 'next/headers';
import { auth } from '@/lib/auth';

/**
 * Resolve the current session in a server component / route handler.
 * Wrapped in React `cache` so multiple calls in one request hit the DB once.
 */
export const getServerSession = cache(async () => {
  return auth.api.getSession({ headers: await headers() });
});
