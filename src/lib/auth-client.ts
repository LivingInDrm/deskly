import { createAuthClient } from 'better-auth/react';

// baseURL is inferred from the current origin in the browser, so the same
// client works in dev and in production without extra configuration.
export const authClient = createAuthClient();

export const { signIn, signUp, signOut, useSession } = authClient;
