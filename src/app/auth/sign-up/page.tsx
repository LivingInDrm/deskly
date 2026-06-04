import { Suspense } from 'react';
import type { Metadata } from 'next';
import { SignUpView } from '@/features/auth/components/sign-up-view';

export const metadata: Metadata = {
  title: 'Create your account · Deskly'
};

export default function SignUpPage() {
  return (
    <Suspense>
      <SignUpView />
    </Suspense>
  );
}
