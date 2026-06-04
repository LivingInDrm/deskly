import PageContainer from '@/components/layout/page-container';
import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import { getQueryClient } from '@/lib/query-client';
import { inquiryByIdOptions } from '@/features/inquiries/queries';
import InquiryDetail from '@/features/inquiries/components/inquiry-detail';

export const metadata = {
  title: 'Inquiry'
};

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const queryClient = getQueryClient();
  void queryClient.prefetchQuery(inquiryByIdOptions(id));

  return (
    <PageContainer>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <InquiryDetail id={id} />
      </HydrationBoundary>
    </PageContainer>
  );
}
