'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { authClient } from '@/lib/auth-client';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Icons } from '@/components/icons';

function initials(name: string) {
  return (
    name
      .trim()
      .split(/\s+/)
      .map((p) => p[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'U'
  );
}

export function ProfileView({ name, email }: { name: string; email: string }) {
  const router = useRouter();
  const [displayName, setDisplayName] = useState(name);
  const [savingName, setSavingName] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);

  async function saveName(e: React.FormEvent) {
    e.preventDefault();
    if (!displayName.trim()) return;
    setSavingName(true);
    const { error } = await authClient.updateUser({ name: displayName.trim() });
    setSavingName(false);
    if (error) {
      toast.error(error.message ?? 'Could not update your name.');
      return;
    }
    toast.success('Profile updated.');
    router.refresh();
  }

  async function savePassword(e: React.FormEvent) {
    e.preventDefault();
    if (newPassword.length < 8) {
      toast.error('New password must be at least 8 characters.');
      return;
    }
    setSavingPassword(true);
    const { error } = await authClient.changePassword({
      currentPassword,
      newPassword,
      revokeOtherSessions: true
    });
    setSavingPassword(false);
    if (error) {
      toast.error(error.message ?? 'Could not change your password.');
      return;
    }
    toast.success('Password changed.');
    setCurrentPassword('');
    setNewPassword('');
  }

  return (
    <div className='grid max-w-3xl gap-6'>
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Update how your name appears across Deskly.</CardDescription>
        </CardHeader>
        <form onSubmit={saveName}>
          <CardContent className='flex flex-col gap-6'>
            <div className='flex items-center gap-4'>
              <Avatar className='size-14'>
                <AvatarFallback className='text-lg'>{initials(displayName || name)}</AvatarFallback>
              </Avatar>
              <div className='text-muted-foreground text-sm'>{email}</div>
            </div>
            <div className='grid gap-2 sm:max-w-sm'>
              <Label htmlFor='name'>Display name</Label>
              <Input
                id='name'
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                required
              />
            </div>
          </CardContent>
          <CardFooter className='border-t'>
            <Button type='submit' disabled={savingName || displayName.trim() === name}>
              {savingName && <Icons.spinner className='mr-2 size-4 animate-spin' />}
              Save changes
            </Button>
          </CardFooter>
        </form>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Password</CardTitle>
          <CardDescription>
            Change your password. This will sign you out of other devices.
          </CardDescription>
        </CardHeader>
        <form onSubmit={savePassword}>
          <CardContent className='grid gap-4 sm:max-w-sm'>
            <div className='grid gap-2'>
              <Label htmlFor='current-password'>Current password</Label>
              <Input
                id='current-password'
                type='password'
                autoComplete='current-password'
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
              />
            </div>
            <div className='grid gap-2'>
              <Label htmlFor='new-password'>New password</Label>
              <Input
                id='new-password'
                type='password'
                autoComplete='new-password'
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder='At least 8 characters'
                required
              />
            </div>
          </CardContent>
          <CardFooter className='border-t'>
            <Button type='submit' variant='outline' disabled={savingPassword}>
              {savingPassword && <Icons.spinner className='mr-2 size-4 animate-spin' />}
              Update password
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
