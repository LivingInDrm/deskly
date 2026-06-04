import * as z from 'zod';

export const inquirySchema = z.object({
  customerName: z.string().min(2, 'Customer name is required.'),
  customerEmail: z.string().email('Enter a valid email address.'),
  customerCompany: z.string(),
  channel: z.string().min(1, 'Select a channel.'),
  subject: z.string().min(3, 'Add a short subject.'),
  message: z.string().min(5, 'Add the inquiry details.'),
  status: z.string().min(1),
  priority: z.string().min(1),
  assignee: z.string()
});

export type InquiryFormValues = {
  customerName: string;
  customerEmail: string;
  customerCompany: string;
  channel: string;
  subject: string;
  message: string;
  status: string;
  priority: string;
  assignee: string;
};
