import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { nextCookies } from 'better-auth/next-js';
import { prisma } from './prisma';

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: 'sqlite' }),
  emailAndPassword: {
    enabled: true,
    // Sign the user in right after they register — no email verification step,
    // which keeps the self-hosted flow simple for a small-business owner.
    autoSignIn: true,
    minPasswordLength: 8
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24 // refresh the session if older than 1 day
  },
  // nextCookies() must be the last plugin — it forwards Set-Cookie headers
  // from server actions so login/logout work without manual cookie handling.
  plugins: [nextCookies()]
});

export type Session = typeof auth.$Infer.Session;
