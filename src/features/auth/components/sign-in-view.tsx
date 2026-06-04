'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { signIn } from '@/lib/auth-client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Icons } from '@/components/icons';

export function SignInView() {
  const router = useRouter();
  const search = useSearchParams();
  const redirectTo = search.get('redirect') ?? '/dashboard/overview';

  const [email, setEmail] = useState('owner@deskly.app');
  const [password, setPassword] = useState('deskly1234');
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const { error } = await signIn.email({ email, password });
    setLoading(false);
    if (error) {
      toast.error(error.message ?? 'Unable to sign in. Check your details and try again.');
      return;
    }
    router.push(redirectTo);
    router.refresh();
  }

  return (
    <div className='flex flex-col gap-6'>
      <div className='flex flex-col gap-2'>
        <h1 className='text-2xl font-semibold tracking-tight'>Welcome back</h1>
        <p className='text-muted-foreground text-sm'>Sign in to your Deskly workspace.</p>
      </div>

      <form onSubmit={onSubmit} className='flex flex-col gap-4'>
        <div className='flex flex-col gap-2'>
          <Label htmlFor='email'>Email</Label>
          <Input
            id='email'
            type='email'
            autoComplete='email'
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder='you@business.com'
          />
        </div>
        <div className='flex flex-col gap-2'>
          <Label htmlFor='password'>Password</Label>
          <Input
            id='password'
            type='password'
            autoComplete='current-password'
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder='••••••••'
          />
        </div>
        <Button type='submit' className='w-full' disabled={loading}>
          {loading && <Icons.spinner className='mr-2 size-4 animate-spin' />}
          Sign in
        </Button>
      </form>

      <div className='bg-muted/50 text-muted-foreground rounded-lg border p-3 text-xs'>
        <span className='text-foreground font-medium'>Demo account</span> — owner@deskly.app /
        deskly1234
      </div>

      <p className='text-muted-foreground text-center text-sm'>
        New to Deskly?{' '}
        <Link
          href='/auth/sign-up'
          className='text-foreground font-medium underline-offset-4 hover:underline'
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
