import { auth } from '@/lib/auth';
import { toNextJsHandler } from 'better-auth/next-js';

// Mounts all better-auth endpoints (sign-in, sign-up, sign-out, session, ...)
// under /api/auth/*.
export const { GET, POST } = toNextJsHandler(auth.handler);
