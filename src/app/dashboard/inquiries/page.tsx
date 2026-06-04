import PageContainer from '@/components/layout/page-container';
import { buttonVariants } from '@/components/ui/button';
import InquiryListingPage from '@/features/inquiries/components/inquiry-listing';
import { searchParamsCache } from '@/lib/searchparams';
import { cn } from '@/lib/utils';
import { Icons } from '@/components/icons';
import Link from 'next/link';
import { SearchParams } from 'nuqs/server';

export const metadata = {
  title: 'Inquiries'
};

type PageProps = {
  searchParams: Promise<SearchParams>;
};

export default async function Page(props: PageProps) {
  const searchParams = await props.searchParams;
  searchParamsCache.parse(searchParams);

  return (
    <PageContainer
      pageTitle='Customer inquiries'
      pageDescription='Every question, request, and complaint in one shared inbox.'
      pageHeaderAction={
        <Link
          href='/dashboard/inquiries/new'
          className={cn(buttonVariants(), 'text-xs md:text-sm')}
        >
          <Icons.add className='mr-2 h-4 w-4' /> Log inquiry
        </Link>
      }
    >
      <InquiryListingPage />
    </PageContainer>
  );
}
