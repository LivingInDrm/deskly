import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import PageContainer from '@/components/layout/page-container';
import { getServerSession } from '@/lib/get-session';
import { ProfileView } from '@/features/profile/components/profile-view';

export const metadata: Metadata = {
  title: 'Settings · Deskly'
};

export default async function ProfilePage() {
  const session = await getServerSession();
  if (!session) redirect('/auth/sign-in');

  return (
    <PageContainer pageTitle='Settings' pageDescription='Manage your account and security.'>
      <ProfileView name={session.user.name} email={session.user.email} />
    </PageContainer>
  );
}
