import { mutationOptions } from '@tanstack/react-query';
import { getQueryClient } from '@/lib/query-client';
import { createInquiry, updateInquiry, deleteInquiry } from './actions';
import { inquiryKeys } from './queries';
import type { InquiryMutationPayload } from './types';

export const createInquiryMutation = mutationOptions({
  mutationFn: (data: InquiryMutationPayload) => createInquiry(data),
  onSuccess: () => {
    getQueryClient().invalidateQueries({ queryKey: inquiryKeys.all });
  }
});

export const updateInquiryMutation = mutationOptions({
  mutationFn: ({ id, values }: { id: string; values: InquiryMutationPayload }) =>
    updateInquiry(id, values),
  onSuccess: () => {
    getQueryClient().invalidateQueries({ queryKey: inquiryKeys.all });
  }
});

export const deleteInquiryMutation = mutationOptions({
  mutationFn: (id: string) => deleteInquiry(id),
  onSuccess: () => {
    getQueryClient().invalidateQueries({ queryKey: inquiryKeys.all });
  }
});
