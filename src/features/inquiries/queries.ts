import { queryOptions } from '@tanstack/react-query';
import { listInquiries, getInquiry } from './actions';
import type { InquiryFilters } from './types';

export const inquiryKeys = {
  all: ['inquiries'] as const,
  list: (filters: InquiryFilters) => [...inquiryKeys.all, 'list', filters] as const,
  detail: (id: string) => [...inquiryKeys.all, 'detail', id] as const
};

export const inquiriesQueryOptions = (filters: InquiryFilters) =>
  queryOptions({
    queryKey: inquiryKeys.list(filters),
    queryFn: () => listInquiries(filters)
  });

export const inquiryByIdOptions = (id: string) =>
  queryOptions({
    queryKey: inquiryKeys.detail(id),
    queryFn: () => getInquiry(id)
  });
