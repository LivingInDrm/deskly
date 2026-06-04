// Serialized inquiry (dates as ISO strings) — the shape used across the UI and
// returned by server actions, so React Query hydration matches on server/client.
export type Inquiry = {
  id: string;
  customerName: string;
  customerEmail: string;
  customerCompany: string | null;
  channel: string;
  subject: string;
  message: string;
  status: string;
  priority: string;
  assignee: string | null;
  resolvedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type InquiryFilters = {
  page?: number;
  limit?: number;
  search?: string;
  // comma-separated lists, matching the data-table multiSelect URL format
  status?: string;
  priority?: string;
  channel?: string;
  sort?: string;
};

export type InquiriesResponse = {
  success: boolean;
  time: string;
  total_inquiries: number;
  offset: number;
  limit: number;
  inquiries: Inquiry[];
};

export type InquiryByIdResponse = {
  success: boolean;
  inquiry: Inquiry | null;
};

export type InquiryMutationPayload = {
  customerName: string;
  customerEmail: string;
  customerCompany?: string | null;
  channel: string;
  subject: string;
  message: string;
  status: string;
  priority: string;
  assignee?: string | null;
};
