import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import { getQueryClient } from '@/lib/query-client';
import { searchParamsCache } from '@/lib/searchparams';
import { inquiriesQueryOptions } from '../queries';
import { InquiryTable } from './inquiry-tables';

export default function InquiryListingPage() {
  const page = searchParamsCache.get('page');
  const search = searchParamsCache.get('subject');
  const pageLimit = searchParamsCache.get('perPage');
  const status = searchParamsCache.get('status');
  const priority = searchParamsCache.get('priority');
  const channel = searchParamsCache.get('channel');
  const sort = searchParamsCache.get('sort');

  const filters = {
    page,
    limit: pageLimit,
    ...(search && { search }),
    ...(status && { status }),
    ...(priority && { priority }),
    ...(channel && { channel }),
    ...(sort && { sort })
  };

  const queryClient = getQueryClient();
  void queryClient.prefetchQuery(inquiriesQueryOptions(filters));

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <InquiryTable />
    </HydrationBoundary>
  );
}
