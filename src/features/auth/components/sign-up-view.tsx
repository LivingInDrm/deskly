'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { signUp } from '@/lib/auth-client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Icons } from '@/components/icons';

export function SignUpView() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 8) {
      toast.error('Please use a password with at least 8 characters.');
      return;
    }
    setLoading(true);
    const { error } = await signUp.email({ name, email, password });
    setLoading(false);
    if (error) {
      toast.error(error.message ?? 'Unable to create your account. Please try again.');
      return;
    }
    toast.success('Your workspace is ready.');
    router.push('/dashboard/overview');
    router.refresh();
  }

  return (
    <div className='flex flex-col gap-6'>
      <div className='flex flex-col gap-2'>
        <h1 className='text-2xl font-semibold tracking-tight'>Create your account</h1>
        <p className='text-muted-foreground text-sm'>Start managing your customer desk today.</p>
      </div>

      <form onSubmit={onSubmit} className='flex flex-col gap-4'>
        <div className='flex flex-col gap-2'>
          <Label htmlFor='name'>Your name</Label>
          <Input
            id='name'
            autoComplete='name'
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder='Jordan Rivera'
          />
        </div>
        <div className='flex flex-col gap-2'>
          <Label htmlFor='email'>Work email</Label>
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
            autoComplete='new-password'
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder='At least 8 characters'
          />
        </div>
        <Button type='submit' className='w-full' disabled={loading}>
          {loading && <Icons.spinner className='mr-2 size-4 animate-spin' />}
          Create account
        </Button>
      </form>

      <p className='text-muted-foreground text-center text-sm'>
        Already have an account?{' '}
        <Link
          href='/auth/sign-in'
          className='text-foreground font-medium underline-offset-4 hover:underline'
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
