import { Suspense } from 'react';
import type { Metadata } from 'next';
import { SignInView } from '@/features/auth/components/sign-in-view';

export const metadata: Metadata = {
  title: 'Sign in · Deskly'
};

export default function SignInPage() {
  return (
    <Suspense>
      <SignInView />
    </Suspense>
  );
}
