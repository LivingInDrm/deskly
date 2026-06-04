import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getSessionCookie } from 'better-auth/cookies';

/**
 * Edge route-gating (Next 16 proxy / middleware).
 *
 * This is an *optimistic* check — it only looks for the session cookie, never
 * the database, so it stays fast on the edge. Full session validation happens
 * in server components via getServerSession(). Unauthenticated users are sent
 * to sign-in; already-authenticated users are kept out of the auth pages.
 */
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const hasSession = Boolean(getSessionCookie(req));

  const isAuthPage = pathname.startsWith('/auth');
  const isProtected = pathname.startsWith('/dashboard');

  if (isProtected && !hasSession) {
    const url = new URL('/auth/sign-in', req.url);
    if (pathname !== '/dashboard/overview') url.searchParams.set('redirect', pathname);
    return NextResponse.redirect(url);
  }

  if (isAuthPage && hasSession) {
    return NextResponse.redirect(new URL('/dashboard/overview', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next|api/auth|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)'
  ]
};
